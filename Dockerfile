# ============================================================
# 阶段一：前端构建（Node 22 + Vite → 静态资源 dist）
# ============================================================
FROM node:22-alpine AS web
WORKDIR /web

# tactile-ui 通过本地 vendor 目录（file: 依赖）引入，npm ci 之前必须先拷贝 vendor
COPY frontend/package.json frontend/package-lock.json ./
COPY frontend/vendor ./vendor
RUN npm ci --no-audit --no-fund --registry=https://registry.npmmirror.com

COPY frontend/ ./
RUN npm run build

# ============================================================
# 阶段二：后端构建（Maven + JDK 8）—— 多阶段构建，最终镜像不包含 Maven 与源码
# ============================================================
FROM maven:3.9-eclipse-temurin-8 AS build
WORKDIR /build

# 先只复制 pom.xml 下载依赖：源码改动时可复用这一层缓存，加快重复构建
COPY pom.xml .
RUN mvn -B -q dependency:go-offline

# 复制源码，并把前端构建产物放入 static 目录一起打包进 jar
COPY src ./src
COPY --from=web /web/dist ./src/main/resources/static
RUN mvn -B -q clean package -DskipTests

# ============================================================
# 阶段三：运行（仅 JRE + 可执行 jar）
# ============================================================
FROM eclipse-temurin:8-jre

# 时区 + 健康检查所需的 curl
ENV TZ=Asia/Shanghai \
    JAVA_OPTS="-Xms256m -Xmx512m"
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl tzdata \
    && rm -rf /var/lib/apt/lists/* \
    && ln -snf /usr/share/zoneinfo/$TZ /etc/localtime \
    && echo "$TZ" > /etc/timezone

WORKDIR /app
COPY --from=build /build/target/java5ssm01.jar /app/app.jar

# 创建无登录权限的非 root 用户运行应用，降低容器被突破后的风险
RUN groupadd --gid 10001 app \
    && useradd --uid 10001 --gid app --no-create-home --shell /usr/sbin/nologin app \
    && chown app:app /app/app.jar
USER app

EXPOSE 8889

# 依赖 actuator 的 /actuator/health 端点
HEALTHCHECK --interval=15s --timeout=5s --start-period=45s --retries=5 \
    CMD curl -fsS http://127.0.0.1:8889/actuator/health || exit 1

# 使用 sh -c 以便展开 JAVA_OPTS 环境变量，exec 让 java 成为 PID 1 正确接收停止信号
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar /app/app.jar"]