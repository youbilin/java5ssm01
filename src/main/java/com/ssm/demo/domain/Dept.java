package com.ssm.demo.domain;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 部门实体，对应数据库表 dept。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Dept implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 部门编号（主键，自增） */
    private Integer deptId;

    /** 部门名称 */
    private String deptName;

    /** 部门备注 */
    private String deptRemark;
}