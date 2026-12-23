package com.ssm.demo.domain;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 员工实体，对应数据库表 emp。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Emp implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 员工编号（主键，自增） */
    private Integer empId;

    /** 员工姓名 */
    private String empName;

    /** 员工性别：1 男 / 0 女 */
    private Integer empSex;

    /** 员工地址 */
    private String empAddress;

    /** 员工年龄 */
    private Integer empAge;

    /** 员工工资 */
    private BigDecimal empSalary;

    /** 员工生日 */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime empBirth;

    /** 所属部门编号（外键 -> dept.dept_id） */
    private Integer deptId;
}