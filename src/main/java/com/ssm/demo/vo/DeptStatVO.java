package com.ssm.demo.vo;

import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;

/**
 * 部门维度统计：员工人数与薪资汇总。
 */
@Data
public class DeptStatVO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Integer deptId;
    private String deptName;

    /** 部门员工人数 */
    private Long empCount;

    /** 部门薪资合计 */
    private BigDecimal totalSalary;

    /** 部门平均薪资 */
    private BigDecimal avgSalary;
}