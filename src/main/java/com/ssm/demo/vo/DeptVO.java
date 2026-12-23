package com.ssm.demo.vo;

import lombok.Data;

import java.io.Serializable;

/**
 * 部门视图对象：在部门信息基础上附带员工人数。
 */
@Data
public class DeptVO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Integer deptId;
    private String deptName;
    private String deptRemark;

    /** 该部门下的员工人数 */
    private Integer empCount;
}