package com.ssm.demo.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 员工视图对象：附带所属部门名称，性别同时给出中文描述。
 */
@Data
public class EmpVO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Integer empId;
    private String empName;

    /** 员工性别：1 男 / 0 女 */
    private Integer empSex;

    private String empAddress;
    private Integer empAge;
    private BigDecimal empSalary;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime empBirth;

    private Integer deptId;

    /** 所属部门名称（关联 dept 表） */
    private String deptName;
}