# java5ssm01 · SSM 学生管理系统

![Java](https://img.shields.io/badge/Java-8-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.6.4-6DB33F)
![MyBatis](https://img.shields.io/badge/MyBatis-2.2.2-c71a36)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1)
![Vue](https://img.shields.io/badge/Vue-3.5-4FC08D)
![Docker Compose](https://img.shields.io/badge/Docker%20Compose-ready-2496ED)
![UI](https://img.shields.io/badge/UI-@tactile%2Fui-111111)

基于 **Spring Boot 2.6 + MyBatis + MySQL 8 + Vue 3 + [@tactile/ui](https://github.com/youbilin/tactile-ui)** 的学生管理系统，已完成 **Docker 化架构改造**：前端、后端与 MySQL 均由 `docker compose` 一键构建、启动与编排，无需本地安装 JDK / Maven / Node / MySQL，也不依赖 IDEA 等 IDE。

- 仓库地址：<https://github.com/youbilin/java5ssm01>
- 默认访问：<http://localhost:8889>（演示账号 `admin` / `admin123`）

---

## 目录

- [基本功能](#基本功能)
- [交互阻尼调校（速度倍率 1×）](#交互阻尼调校速度倍率-1)
- [技术栈](#技术栈)
- [架构设计](#架构设计)
- [构建方法](#构建方法)
- [测试结果](#测试结果)
- [前端页面截图](#前端页面截图)
- [相较初版项目的改动](#相较初版项目的改动)
- [接口一览](#接口一览)
- [配置项](#配置项)
- [常见问题](#常见问题)

---

## 基本功能

| 模块 | 功能说明 |
| --- | --- |
| 登录 | 账号密码登录（沿用 `userinfo` 表）；前端路由守卫 + `localStorage` 保持登录态，退出登录清理会话 |
| 数据看板 | 系统用户、班级、学生、部门、员工、薪资总额 6 项 KPI；部门人员 / 平均薪资分布、班级学生人数分布、学生性别分布、员工薪资均值与总额 |
| 用户管理 | 分页列表、关键字搜索、新增、编辑（密码留空则不修改）、删除 |
| 班级管理 | 班级 CRUD、学生人数统计、班级下拉选项；班级下仍有学生时禁止删除并提示 |
| 学生管理 | 学生 CRUD、关键字搜索（学号 / 姓名 / 电话 / 住址）、按班级筛选、学号唯一校验、所属班级存在性校验 |
| 部门管理 | 部门 CRUD、员工人数统计、部门下拉选项；部门下仍有员工时禁止删除并提示 |
| 员工管理 | 员工 CRUD、关键字搜索、按部门筛选、性别 / 年龄 / 薪资 / 生日 / 地址维护、所属部门存在性校验 |
| 交互与主题 | 亮 / 暗色主题、3 种强调色（墨 / 蓝 / 青），持久化到 `localStorage`；统一 Toast 与确认弹窗；阻尼速度倍率 1× 的弹簧动效 |

---

## 交互阻尼调校（速度倍率 1×）

前端交互反馈基于 `@tactile/ui` 内置的 **480Hz 连续速度弹簧引擎**（`src/physics/spring-engine.ts`，固定 480Hz 子步积分，打断时保留真实物理速度）。本项目在其之上做了统一调校：

- **速度倍率固定 1×**：`frontend/src/utils/motion.js` 在应用启动时显式调用 `setMotionSpeed(1)`，并把实际倍率写入 `<html data-motion-speed="1">`；CSS 变量 `--t-motion-speed: 1` 与之对应，保证弹簧按真实时间积分，不加速、不减速。
- **四类弹簧角色按临界阻尼调校**（`ζ = c / (2√(k·m)) ≈ 1.0`），收尾干脆、无回弹抖动、无拖沓：

| 弹簧角色 | 使用场景 | 刚度 `k` | 阻尼 `c` | 质量 `m` | 阻尼比 `ζ` | 手感 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `tactile` | 按钮 / 按压反馈 | 420 | 41 | 1 | ≈ 1.00 | 临界阻尼，纯油阻尼、不回弹 |
| `glide` | 分段胶囊 / Tab / 开关 / 面包屑 | 360 | 38 | 1 | ≈ 1.00 | 平滑跟随、收尾干净 |
| `weighted` | 滑块 / 拖拽跟随 | 480 | 44 | 1 | ≈ 1.00 | 跟手且稳定，无抖动 |
| `snappy` | 弹窗 / 折叠 / 微反馈 | 320 | 36 | 1 | ≈ 1.01 | 略快、近临界，响应更利落 |

- **自定义交互细节**（`frontend/src/styles/main.css`）：
  - 侧边导航：`background-color / color / transform / box-shadow` 使用 `160ms / 240ms` + `--t-ease-out` 阻尼曲线，按压缩放 `scale(0.98)`；
  - 看板进度条与性别占比条：首次挂载以 `560ms var(--t-ease-out)` 从 `scaleX(0)` 生长到 `1`，数据更新时宽度按 `420ms` 缓动过渡；
  - 尊重系统 `prefers-reduced-motion: reduce`：关闭装饰性生长动画与按压缩放，弹簧引擎自动跳至终点。
- **调校入口**：`frontend/src/utils/motion.js`、`frontend/src/styles/main.css`（`:root` 中的 `--t-spring-<role>-stiffness / damping` 变量）；`@tactile/ui` 源码以本地 vendor 形式存放于 `frontend/vendor/tactile-ui`，未修改其构建产物。

---

## 技术栈

| 层 | 技术 |
| --- | --- |
| 后端 | Spring Boot 2.6.4 / Java 8、MyBatis 2.2.2（XML 映射）、Druid 1.2.6、PageHelper 1.4.1、Spring Boot Validation、Spring Boot Actuator |
| 数据库 | MySQL 8.0（容器），首次启动自动建库建表并导入初始数据；字符集 `utf8mb4`，时区 `Asia/Shanghai` |
| 前端 | Vue 3.5、Vue Router 4（hash 路由）、Vite 6、Lit 3 |
| UI 组件库 | [@tactile/ui](https://github.com/youbilin/tactile-ui) 0.1.0（Lit Web Components + 480Hz 弹簧阻尼，本地 vendored 到 `frontend/vendor/tactile-ui`） |
| 容器与编排 | Docker 三阶段构建（`node:22-alpine` → `maven:3.9-eclipse-temurin-8` → `eclipse-temurin:8-jre`）+ Docker Compose（健康检查、命名卷、自定义 bridge 网络） |

> `@tactile/ui` 未发布到 npm，项目将其构建产物 `dist`（含 `tokens.css`、`register.js`、`components/*`、`physics/*` 等）与 `package.json`、`LICENSE`、`README.md` 一起放入 `frontend/vendor/tactile-ui/`，前端通过 `"@tactile/ui": "file:./vendor/tactile-ui"` 引入。

---

## 架构设计

```mermaid
flowchart TB
  subgraph Browser["浏览器 · Vue 3 单页应用"]
    direction LR
    V["7 个视图 + ConfirmDialog<br/>Vue Router（hash 模式）"]
    T["@tactile/ui 0.1.0<br/>Lit Web Components · 480Hz 弹簧引擎<br/>阻尼速度倍率 1×"]
    V --> T
  end

  subgraph Docker["Docker Compose · 网络 java5ssm-net"]
    direction TB
    subgraph App["容器 java5ssm-app · 端口 8889"]
      direction TB
      S["classpath:/static<br/>Vite 构建产物（已打进 jar）"]
      C["Controller 层<br/>UserInfo · Classes · Student · Dept · Emp · Dashboard"]
      SV["Service 层<br/>参数校验 · 唯一性 / 存在性校验 · 删除保护 · 统计聚合"]
      M["Mapper 层 · MyBatis XML<br/>PageHelper 分页"]
      C --> SV --> M
      S -. "同源托管" .-> C
    end

    subgraph DB["容器 java5ssm-mysql · 端口 3306"]
      direction TB
      MY[("MySQL 8.0 · 数据库 java5db<br/>userinfo / classes / student / dept / emp")]
      INIT["docker/mysql/init/01-init.sql<br/>首次创建空数据卷时执行"]
      INIT -. "初始化" .-> MY
    end

    VOL[("命名卷 java5ssm-mysql-data")]
    App -->|"JDBC · Druid 连接池"| DB
    DB --- VOL
  end

  Browser -->|"HTTP JSON / 静态资源 · 同源 :8889"| App
```

**请求链路与分层职责**

1. 浏览器访问 `http://localhost:8889`，Tomcat 直接返回打进 jar 的 `static/index.html` 与 Vite 构建产物；前端接口请求同源发出，无需额外 Nginx 或跨域配置。
2. `Controller` 负责路由与参数绑定（`@Valid` 校验），统一返回 `Result<T>`：`{"code": 1, "msg": "...", "count": null, "data": ...}`，`code = 1` 成功、`0` 失败。
3. `Service` 承担业务规则：用户名 / 学号唯一性校验、班级与部门存在性校验、有关联数据时的删除保护、数据看板聚合统计；异常由 `BusinessException` + `GlobalExceptionHandler` 统一转换为 `Result`。
4. `Mapper`（MyBatis XML）+ PageHelper 完成分页查询与统计 SQL；`Druid` 连接池通过 Docker 内网访问 `mysql:3306`。
5. MySQL 容器首次创建 `java5ssm-mysql-data` 数据卷时自动执行 `docker/mysql/init/01-init.sql`（建库、建表、初始化数据）；`app` 容器通过 `depends_on: condition: service_healthy` 等待 MySQL 健康后再启动。
6. 前端开发/构建链路：Vue 3 SPA → Vite 构建 → Docker `web` 阶段产物拷入 `src/main/resources/static` → 与后端一起打成可执行 jar。

### 项目结构

```text
java5ssm01
├── Dockerfile                      # 三阶段构建：Node 构建前端 → Maven 打包 → 仅 JRE 运行
├── docker-compose.yml              # app + mysql 编排（健康检查、命名卷、自定义网络）
├── .dockerignore                   # 构建上下文排除项（node_modules、dist、target 等）
├── .env.example                    # 环境变量示例（端口、MySQL 账号、JVM 参数）
├── pom.xml / mvnw / mvnw.cmd       # Maven 构建与 Wrapper
├── docker/mysql/init/01-init.sql   # 建库建表 + 初始数据（首次创建数据卷时执行）
├── docs/screenshots/               # README 使用的 9 张前端页面截图（Playwright 无头采集）
├── frontend/                       # Vue 3 + Vite 前端工程
│   ├── index.html                  # 入口（首屏前恢复本地主题，避免闪烁）
│   ├── vite.config.js              # t-* 自定义元素白名单、开发代理到 127.0.0.1:8889
│   ├── vendor/tactile-ui/          # @tactile/ui 构建产物（dist + package.json 等）
│   └── src/
│       ├── main.js                 # 引入 tokens.css / register / 全局样式；初始化阻尼配置
│       ├── App.vue                 # <router-view> + 全局 <t-toast>
│       ├── api/                    # http.js（fetch 封装）、index.js（各模块接口）
│       ├── components/ConfirmDialog.vue
│       ├── layouts/AdminLayout.vue # 侧边栏 + 顶栏（主题 / 强调色切换、用户信息、退出）
│       ├── router/index.js         # hash 路由 + 登录守卫 + 页面标题
│       ├── styles/main.css         # 布局样式 + 阻尼弹簧 token 调校
│       ├── utils/                  # auth.js、toast.js、icons.js、motion.js（阻尼 1× 初始化）
│       └── views/                  # Login / Dashboard / Users / Classes / Students / Depts / Emps
└── src/
    ├── main/
    │   ├── java/com/ssm/demo/
    │   │   ├── DemoApplication.java
    │   │   ├── common/             # Result、PageResult、exception（BusinessException + 全局异常）
    │   │   ├── config/WebConfig.java
    │   │   ├── controller/         # UserInfo / Classes / Student / Dept / Emp / Dashboard
    │   │   ├── domain/             # UserInfo、Classes、Student、Dept、Emp
    │   │   ├── dto/                # PageQueryDTO、Login/Register、各模块 DTO 与 Query DTO
    │   │   ├── mapper/             # MyBatis Mapper 接口（6 个）
    │   │   ├── service/ + impl/    # 业务接口与实现（6 组）
    │   │   └── vo/                 # 出参对象（UserInfoVO、DashboardVO、各类统计 VO 等）
    │   └── resources/
    │       ├── application.yml     # 配置全部支持环境变量覆盖
    │       ├── mappers/            # 6 个 MyBatis XML 映射文件
    │       └── mybatis-generater.xml
    └── test/java/com/ssm/demo/     # 35 个控制器 / 业务层测试（不依赖数据库）
```

---

## 构建方法

### 方式一：Docker Compose 一键构建（推荐）

前置条件：安装并启动 **Docker Desktop**（Windows / macOS）或 Docker Engine + Compose 插件（Linux）。

```powershell
# 在项目根目录执行：构建前端 + 后端镜像，并启动 mysql 与 app
docker compose up -d --build

# 查看容器状态（等待 java5ssm-app 变为 healthy）
docker compose ps

# 查看应用日志
docker compose logs -f app
```

启动后访问：

| 项目 | 默认值 |
| --- | --- |
| 管理后台（前端 + 接口同源） | <http://localhost:8889> |
| 健康检查 | <http://localhost:8889/actuator/health> |
| 后端接口示例 | <http://localhost:8889/dashboard/stats>、<http://localhost:8889/user/list?pageNum=1&pageSize=10> |
| MySQL（宿主机工具连接） | `127.0.0.1:3306` · root / `root123456` · 应用账号 `ssm` / `ssm123456` · 库 `java5db` |
| 演示账号 | `admin` / `admin123`（初始数据另有 `jack` / `123123`、`12312` / `1111` 等账号） |
| 初始业务数据 | 用户 5、班级 4、学生 2、部门 3、员工 6 |

常用命令：

```powershell
docker compose stop            # 停止（保留容器与数据）
docker compose start           # 再次启动
docker compose down            # 删除容器与网络（数据卷保留）
docker compose down -v         # 删除容器 + 数据卷（下次启动会重新执行初始化 SQL）
docker compose up -d --build   # 修改代码后重新构建并启动
```

> 自定义端口 / 密码：`Copy-Item .env.example .env`，修改 `.env` 后重新 `docker compose up -d`。Linux / macOS 使用 `cp .env.example .env`。

#### Docker 三阶段构建说明

| 阶段 | 基础镜像 | 主要工作 |
| --- | --- | --- |
| `web` | `node:22-alpine` | 拷贝 `package.json`、`package-lock.json`、`vendor/` → `npm ci`（npmmirror 源）→ 拷贝前端源码 → `npm run build` 生成 `/web/dist` |
| `build` | `maven:3.9-eclipse-temurin-8` | 先 `dependency:go-offline` 预热依赖缓存；拷贝后端源码；把 `/web/dist` 拷入 `src/main/resources/static`；`mvn clean package -DskipTests` |
| 运行阶段 | `eclipse-temurin:8-jre` | 仅拷贝可执行 jar；创建非 root 用户 `app` 运行；内置 `HEALTHCHECK` 检查 `/actuator/health`；只暴露 `8889` 端口 |

### 方式二：本地开发（不使用 IDEA）

**后端**（需要 JDK 8 + Maven，项目自带 `mvnw`）：

```powershell
# 1. 只用 Docker 启动 MySQL（宿主机端口 3306）
docker compose up -d mysql

# 2. 启动应用（默认连接 127.0.0.1:3306，账号 ssm/ssm123456，可用 DB_HOST/DB_PORT 等环境变量覆盖）
.\mvnw.cmd spring-boot:run

# 3. 运行测试（纯单元 / 切片测试，不需要数据库，共 35 个用例）
.\mvnw.cmd test
```

若本地 `JAVA_HOME` 是 JDK 9+，请切换 `JAVA_HOME` 到 JDK 8，或直接使用 Docker 方式构建运行。

**前端**（需要 Node.js 18+，推荐 22）：

```powershell
cd frontend
npm install            # 同时安装本地 vendor 的 @tactile/ui 与 lit
npm run dev            # http://localhost:5173，/user /classes /student /dept /emp /dashboard /actuator 代理到 127.0.0.1:8889
npm run build          # 构建产物输出到 frontend/dist
```

> 后端地址可用环境变量 `VITE_BACKEND_URL` 覆盖（默认 `http://127.0.0.1:8889`）；`VITE_API_BASE` 默认空（同源请求）。
> Docker 构建不要求本地先执行 `npm run build`：`web` 阶段会在容器内完成构建并把 `dist` 打进 jar。

**MyBatis 代码生成器**（按需手动执行，不参与日常打包）：

```powershell
docker compose up -d mysql
mvn -Pmybatis-gen mybatis-generator:generate
```

> 生成文件会覆盖 `domain` / `mapper` / `mappers` 下的同名文件，执行前请先备份。

---

## 测试结果

<details>
<summary><b>🧪 点击展开：测试结果表</b></summary>

**测试环境**：Windows · Docker Desktop（Engine 27.4.0 / Compose 2.31.0）· JDK 1.8.0_91 · Maven 3.9 · Node v22.23.2 · Chromium（Playwright 1.57 无头）

| 测试类型 | 执行方式 | 覆盖内容 | 用例 / 断言 | 结果 |
| --- | --- | --- | --- | --- |
| 后端单元 / 切片测试 | `mvn -o -B test`（JDK 8） | Controller 参数校验与 JSON 契约、全局异常处理；`UserInfoServiceImpl` 业务分支 | 35 / 35 | ✅ 全部通过 |
| REST API 冒烟测试 | 运行中的 Docker 栈（`127.0.0.1:8889`） | 健康检查、登录成功 / 失败、分页参数校验、看板聚合与基线、用户 CRUD、班级–学生与部门–员工联动、重复学号拒绝、外键删除保护、临时数据清理与基线恢复 | 31 / 31 | ✅ 全部通过 |
| 前端无头 UI 验收 | Playwright + Chromium（1440 × 900） | 登录跳转、看板 6 张 KPI 卡片、亮 / 暗主题切换、5 个管理列表页、员工编辑弹窗、阻尼配置生效（`data-motion-speed="1"`、`--t-motion-speed: 1`、四角色弹簧参数） | 9 张页面截图，`console` / `pageerror` 均为 0 | ✅ 通过 |
| 容器构建与健康检查 | `docker compose build && docker compose up -d` | 三阶段镜像构建、MySQL 健康检查、`java5ssm-app` 与 `java5ssm-mysql` 均 healthy、`/actuator/health` 返回 `UP` | 2 / 2 容器 healthy | ✅ 通过 |

**后端测试明细（35 个用例）**

| 测试类 | 用例数 | 结果 |
| --- | ---: | --- |
| `UserInfoControllerTest` | 17 | ✅ 通过 |
| `UserInfoServiceImplTest` | 7 | ✅ 通过 |
| `ClassesControllerTest` | 6 | ✅ 通过 |
| `StudentControllerTest` | 4 | ✅ 通过 |
| `DashboardControllerTest` | 1 | ✅ 通过 |
| **合计** | **35** | **✅ 全部通过（0 失败 / 0 错误 / 0 跳过）** |

> 冒烟测试使用临时数据（临时用户、班级、学生、部门、员工）并在结束时清理，最终基线恢复为：用户 5、班级 4、学生 2、部门 3、员工 6。

</details>

---

## 前端页面截图

<details>
<summary><b>📸 点击展开：前端页面截图（9 张，1440 × 900，采集自 Docker 运行实例）</b></summary>

| 登录页 | 数据看板（亮色主题） |
| --- | --- |
| ![登录页](docs/screenshots/01-login.png) | ![数据看板 · 亮色](docs/screenshots/02-dashboard-light.png) |

| 数据看板（暗色主题） | 用户管理 |
| --- | --- |
| ![数据看板 · 暗色](docs/screenshots/03-dashboard-dark.png) | ![用户管理](docs/screenshots/04-users.png) |

| 班级管理 | 学生管理 |
| --- | --- |
| ![班级管理](docs/screenshots/05-classes.png) | ![学生管理](docs/screenshots/06-students.png) |

| 部门管理 | 员工管理 |
| --- | --- |
| ![部门管理](docs/screenshots/07-depts.png) | ![员工管理](docs/screenshots/08-emps.png) |

| 员工编辑弹窗 | |
| --- | --- |
| ![员工编辑弹窗](docs/screenshots/09-emp-dialog.png) | 编辑时自动回填姓名、部门、性别、年龄、月薪、生日与联系地址 |

</details>

---

## 相较初版项目的改动

| 维度 | 初版项目 | 当前项目 |
| --- | --- | --- |
| 运行方式 | 依赖 IDEA 打开并配置本地 JDK / Tomcat / MySQL | 删除 IDE 专属文件；三阶段 `Dockerfile` + `docker-compose.yml` 一键构建启动，命令行即可开发 |
| 数据库 | 手动安装 MySQL 并导入 `java5db.sql` | MySQL 8.0 容器化；`docker/mysql/init/01-init.sql` 首次启动自动建库建表并导入初始数据；`utf8mb4` + 数据卷持久化 |
| 代码分层 | 仅 controller / service / mapper 与实体，缺少 DTO、VO、异常处理 | 补全 `dto`（入参 + 校验 + 统一分页）、`vo`（出参剔除密码）、`common`（`Result<T>`、`PageResult`、全局异常）、`config` |
| 业务模块 | 只有用户模块；`classes` / `student` / `dept` / `emp` 四张表没有 Java 代码 | 补齐班级、学生、部门、员工四套完整 CRUD 与 `/dashboard/stats` 看板统计，6 个控制器、5 张表全覆盖 |
| 校验与业务约束 | 注册不校验、可重复注册；无关联删除提示 | `@Valid` 参数校验（手机号、性别、年龄、薪资精度等）；学号 / 用户名唯一校验；班级 / 部门存在性校验；有关联数据时禁止删除并给出明确提示；分页上限 100 |
| 接口规范 | 注册 / 登录 / 删除均为 GET，成功只返回提示不返回数据 | 保留旧 GET 接口兼容，新增 POST / PUT / DELETE + JSON 的 RESTful 接口；`Result<T>` 泛型化，登录与查询返回数据且不包含密码 |
| 缺陷修复 | `cId` 序列化为 `cid` 与前端约定不一致；`System.out.println(userInfo.toString())` 在用户不存在时 NPE | `cId` 字段增加 `@JsonProperty("cId")` 统一输出；移除 `toString` 打印，改用 SLF4J 日志，空值分支正常返回 |
| 分页与搜索 | 有 PageHelper 依赖但未使用，没有列表查询 | 各模块均提供分页 + 关键字模糊查询 + 关联筛选（学生按班级、员工按部门）+ 班级 / 部门下拉选项接口 |
| 异常处理 | SQL / 参数异常直接返回 500 堆栈 | `GlobalExceptionHandler` 统一转换为 `Result`，覆盖校验失败、缺参、类型错误、JSON 格式错误、请求方法不支持等场景 |
| 配置与构建 | 数据库账号密码写死在 `application.yml`；`mybatis-generator` 绑定在 `package` 阶段 | 全部改为 `${ENV:默认值}` 占位符并通过环境变量注入；generator 移入 `mybatis-gen` profile；驱动升级为 `com.mysql.cj.jdbc.Driver` |
| 健康检查与测试 | 无健康检查、无自动化测试 | Actuator `/actuator/health` + Docker `HEALTHCHECK`；新增 35 个控制器 / 业务层测试（不依赖数据库） |
| 前端界面 | 只有后端接口，没有前端页面 | 新增 `frontend/`：Vue 3.5 + Vite 6 + Vue Router 4（hash 模式）；基于 `@tactile/ui` 实现登录、数据看板与 5 个管理页面；支持亮 / 暗主题、3 种强调色、统一 Toast 与确认弹窗 |
| 交互体验 | 无统一动效方案 | 接入 tactile-ui 480Hz 弹簧引擎；阻尼速度倍率锁定 1×，四类弹簧角色按临界阻尼调校；看板进度条生长动画、导航按压反馈、`prefers-reduced-motion` 降级 |
| 工程化与文档 | 无容器编排、无项目文档 | `.dockerignore` / `.env.example` / `.gitignore`；README 包含 Mermaid 架构图、可收起测试结果与页面截图、构建方法与初版对比 |

---

## 接口一览

所有接口返回统一结构：

```json
{ "code": 1, "msg": "查询成功！", "count": null, "data": {} }
```

`code = 1` 成功、`0` 失败；分页接口的 `count` 为总记录数，`data` 为当前页列表。

| 模块 | 基础路径 | 主要接口 |
| --- | --- | --- |
| 用户 | `/user` | `GET /list`（分页 + 关键字）、`GET /{userId}`、`POST /login`、`POST /register`、`POST /user`、`PUT /user`、`DELETE /{userId}`；保留 `GET /query`、`GET /login`、`GET /register` 兼容旧接口 |
| 班级 | `/classes` | `GET /list`（含 `studentCount`）、`GET /options`、`GET /{cId}`、`POST /classes`、`PUT /classes`、`DELETE /{cId}` |
| 学生 | `/student` | `GET /list?cId=&keyword=`（含 `className`）、`GET /{stuId}`、`POST /student`、`PUT /student`、`DELETE /{stuId}` |
| 部门 | `/dept` | `GET /list`（含 `empCount`）、`GET /options`、`GET /{deptId}`、`POST /dept`、`PUT /dept`、`DELETE /{deptId}` |
| 员工 | `/emp` | `GET /list?deptId=&keyword=`（含 `deptName`）、`GET /{empId}`、`POST /emp`、`PUT /emp`、`DELETE /{empId}` |
| 看板与系统 | `/dashboard`、`/actuator` | `GET /dashboard/stats`（数量统计、部门人员 / 薪资、班级人数、学生性别、薪资汇总）；`GET /actuator/health` |

请求示例（PowerShell）：

```powershell
# 看板汇总
Invoke-RestMethod "http://localhost:8889/dashboard/stats"

# 分页 + 班级筛选查询学生
Invoke-RestMethod "http://localhost:8889/student/list?pageNum=1&pageSize=10&cId=1"

# 新增班级
Invoke-RestMethod -Method Post -Uri "http://localhost:8889/classes" `
  -ContentType "application/json; charset=utf-8" -Body '{"className":"java06","classCode":"java006","location":"五楼510室"}'

# 修改员工薪资
Invoke-RestMethod -Method Put -Uri "http://localhost:8889/emp" `
  -ContentType "application/json; charset=utf-8" -Body '{"empId":1,"empName":"张小明","empSex":1,"empAge":20,"empSalary":12000,"deptId":3}'
```

参数校验失败示例：`GET /user/list?pageSize=1000` 返回
`{"code":0,"msg":"参数校验失败：pageSize：每页条数最大为 100","count":null,"data":null}`。
业务约束失败示例：删除仍有学生的班级返回 `{"code":0,"msg":"删除失败！该班级下还有学生，请先删除或转移学生",...}`。

---

## 配置项

`application.yml` 中所有环境相关配置均带默认值并支持环境变量覆盖；`docker-compose.yml` 已为 `app` 容器注入数据库连接（容器内通过服务名 `mysql` 访问）。

**Docker Compose（`.env`）**

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `APP_PORT` | `8889` | 应用映射到宿主机的端口 |
| `MYSQL_PORT` | `3306` | MySQL 映射到宿主机的端口 |
| `MYSQL_ROOT_PASSWORD` | `root123456` | MySQL root 密码 |
| `MYSQL_DATABASE` | `java5db` | 业务数据库名（修改后需同步 `01-init.sql` 中的库名） |
| `MYSQL_USER` / `MYSQL_PASSWORD` | `ssm` / `ssm123456` | 应用连接数据库的账号密码 |
| `JAVA_OPTS` | `-Xms256m -Xmx512m` | 应用容器 JVM 参数 |

**后端（`application.yml`）**

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `SERVER_PORT` | `8889` | 应用监听端口 |
| `DB_HOST` / `DB_PORT` | `127.0.0.1` / `3306` | 数据库地址与端口（Docker 内为 `mysql` / `3306`） |
| `DB_NAME` | `java5db` | 数据库名 |
| `DB_USERNAME` / `DB_PASSWORD` | `ssm` / `ssm123456` | 数据库账号密码 |

**前端开发**

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `VITE_BACKEND_URL` | `http://127.0.0.1:8889` | Vite dev server 代理目标 |
| `VITE_API_BASE` | 空（同源） | 前端请求前缀，前后端分离部署到其他域名时使用 |

---

## 常见问题

- **宿主机 3306 / 8889 端口被占用**：复制 `.env.example` 为 `.env`，修改 `MYSQL_PORT` / `APP_PORT` 后重新 `docker compose up -d`；本地直连时对应调整 `DB_PORT` / `SERVER_PORT`。
- **修改了 `01-init.sql` 但没生效**：初始化脚本只在 MySQL 数据卷为空时执行一次，执行 `docker compose down -v` 后重新启动即可（会清空数据库数据）。
- **查看数据库**：用 Navicat / DataGrip 连接 `127.0.0.1:3306`（root / `root123456`，库 `java5db`），或执行 `docker compose exec mysql mysql -uroot -proot123456 java5db`。
- **容器一直不健康**：先看 `docker compose logs app`；`mysql` 通过健康检查后 `app` 才会启动。
- **首次构建较慢**：需要拉取 `node:22-alpine`、Maven / JRE / MySQL 基础镜像并下载依赖，后续构建会复用缓存。
- **前端 `npm install` 报找不到 `@tactile/ui`**：确认 `frontend/vendor/tactile-ui/dist/index.js` 存在（该目录随项目提交，请勿删除）。
- **页面能打开但接口 404 / 跨域**：Docker 部署时页面与接口同源（8889）；本地 `npm run dev` 时请确认后端已在 8889 启动，或设置 `VITE_BACKEND_URL`。

> 安全提示：初始数据中的用户密码沿用原项目的明文形式（用于兼容已有账号），前端登录态为 `localStorage` 标记。生产环境建议改用 BCrypt 哈希、Spring Security + JWT 服务端鉴权，并修改 `.env` 中的默认密码。