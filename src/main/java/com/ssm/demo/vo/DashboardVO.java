package com.ssm.demo.vo;

import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.List;

/**
 * 数据看板汇总统计。
 */
@Data
public class DashboardVO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 系统用户数 */
    private Long userCount;

    /** 班级数 */
    private Long classCount;

    /** 学生数 */
    private Long studentCount;

    /** 部门数 */
    private Long deptCount;

    /** 员工数 */
    private Long empCount;

    /** 员工薪资总额 */
    private BigDecimal totalSalary;

    /** 员工平均薪资 */
    private BigDecimal avgSalary;

    /** 各部门统计 */
    private List<DeptStatVO> deptStats;

    /** 各班级人数统计 */
    private List<ClassStatVO> classStats;

    /** 学生性别分布 */
    private GenderStatVO studentGender;
}