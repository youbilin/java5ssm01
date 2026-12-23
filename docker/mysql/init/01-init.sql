-- ============================================================
-- 数据库初始化脚本：java5db
-- 说明：仅在 MySQL 容器首次创建数据卷（空库）时自动执行。
--       如需重新初始化，执行 docker compose down -v 后再启动。
-- ============================================================
CREATE DATABASE IF NOT EXISTS `java5db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `java5db`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for `classes`
-- ----------------------------
DROP TABLE IF EXISTS `classes`;
CREATE TABLE `classes` (
  `cId` int NOT NULL AUTO_INCREMENT,
  `className` varchar(30) NOT NULL,
  `classCode` varchar(30) NOT NULL,
  `location` varchar(60) DEFAULT NULL,
  PRIMARY KEY (`cId`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of classes
-- ----------------------------
INSERT INTO `classes` VALUES (1, 'java05', 'java001', '五楼509室');
INSERT INTO `classes` VALUES (2, 'java01', 'java002', '四楼409室');
INSERT INTO `classes` VALUES (3, 'java01', 'java002', '四楼409室');
INSERT INTO `classes` VALUES (4, 'java01', 'java002', '四楼409室');

-- ----------------------------
-- Table structure for `dept`
-- ----------------------------
DROP TABLE IF EXISTS `dept`;
CREATE TABLE `dept` (
  `dept_id` int NOT NULL AUTO_INCREMENT COMMENT '部门编号',
  `dept_name` varchar(255) DEFAULT NULL COMMENT '部门名称',
  `dept_remark` varchar(255) DEFAULT NULL COMMENT '部门备注',
  PRIMARY KEY (`dept_id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci ROW_FORMAT=DYNAMIC;

-- ----------------------------
-- Records of dept
-- ----------------------------
INSERT INTO `dept` VALUES (1, '开发一部', '开发一部');
INSERT INTO `dept` VALUES (2, '开发二部', '开发二部');
INSERT INTO `dept` VALUES (3, '开发三部', '开发三部');

-- ----------------------------
-- Table structure for `emp`
-- ----------------------------
DROP TABLE IF EXISTS `emp`;
CREATE TABLE `emp` (
  `emp_id` int NOT NULL AUTO_INCREMENT COMMENT '员工编号',
  `emp_name` varchar(255) DEFAULT NULL COMMENT '员工姓名',
  `emp_sex` int DEFAULT NULL COMMENT '员工性别',
  `emp_address` varchar(255) DEFAULT NULL COMMENT '员工地址',
  `emp_age` varchar(255) DEFAULT NULL COMMENT '员工年龄',
  `emp_salary` decimal(10,2) DEFAULT NULL COMMENT '员工工资',
  `emp_birth` datetime DEFAULT NULL COMMENT '员工生日',
  `dept_id` int DEFAULT NULL COMMENT '所属部门ID',
  PRIMARY KEY (`emp_id`) USING BTREE,
  KEY `fk_emp_dept` (`dept_id`),
  CONSTRAINT `fk_emp_dept` FOREIGN KEY (`dept_id`) REFERENCES `dept` (`dept_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci ROW_FORMAT=DYNAMIC;

-- ----------------------------
-- Records of emp
-- ----------------------------
INSERT INTO `emp` VALUES (1, '张小明', 1, '武汉', '20', 9989.00, '2022-03-28 16:56:46', 3);
INSERT INTO `emp` VALUES (3, 'test', 0, 'gffh', '18', 899999.00, '2022-12-05 02:02:02', 1);
INSERT INTO `emp` VALUES (4, '水电费水电费', 1, '二位', '32', 2456777.00, '2022-12-01 02:01:00', 2);
INSERT INTO `emp` VALUES (5, 'test123', 1, '问问', '23', 123123.00, '2021-03-02 00:00:00', 2);
INSERT INTO `emp` VALUES (7, '刘微', 0, '南京市江宁区', '25', 29900.00, '2002-08-01 00:00:00', 2);
INSERT INTO `emp` VALUES (8, '李宇辉', 1, '福建省厦门市翔安区', '30', 8888.00, '2024-09-18 09:41:00', 2);

-- ----------------------------
-- Table structure for `student`
-- ----------------------------
DROP TABLE IF EXISTS `student`;
CREATE TABLE `student` (
  `stuId` varchar(30) NOT NULL,
  `stuName` varchar(30) NOT NULL,
  `age` int NOT NULL,
  `tel` varchar(50) NOT NULL,
  `sex` char(2) NOT NULL,
  `address` varchar(50) NOT NULL,
  `cId` int DEFAULT NULL,
  PRIMARY KEY (`stuId`),
  KEY `stu_cls_fkey` (`cId`),
  CONSTRAINT `stu_cls_fkey` FOREIGN KEY (`cId`) REFERENCES `classes` (`cId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of student
-- ----------------------------
INSERT INTO `student` VALUES ('s001', '李宇', 23, '13912345678', '男', '荣成市广厦路', 1);
INSERT INTO `student` VALUES ('s002', '张薇', 20, '13899999999', '女', '荣成市什么路', 1);

-- ----------------------------
-- Table structure for `userinfo`
-- ----------------------------
DROP TABLE IF EXISTS `userinfo`;
CREATE TABLE `userinfo` (
  `userId` int NOT NULL AUTO_INCREMENT,
  `userName` varchar(30) NOT NULL,
  `password` varchar(100) NOT NULL,
  `remark` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`userId`),
  UNIQUE KEY `uk_userinfo_username` (`userName`)
) ENGINE=InnoDB AUTO_INCREMENT=52 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Records of userinfo
-- ----------------------------
INSERT INTO `userinfo` VALUES (1, 'admin', 'admin123', '管理员');
INSERT INTO `userinfo` VALUES (3, '李宇', 'admin', '管理员');
INSERT INTO `userinfo` VALUES (49, '刘海', '123123123', '管理员');
INSERT INTO `userinfo` VALUES (50, 'jack', '123123', '管理员');
INSERT INTO `userinfo` VALUES (51, '12312', '1111', '1');

SET FOREIGN_KEY_CHECKS = 1;