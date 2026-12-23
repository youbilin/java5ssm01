package com.ssm.demo.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import javax.validation.constraints.DecimalMin;
import javax.validation.constraints.Digits;
import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 员工新增 / 修改请求参数。
 */
@Data
public class EmpDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 员工编号（修改时必填） */
    private Integer empId;

    @NotBlank(message = "员工姓名不能为空")
    @Size(max = 255, message = "员工姓名长度不能超过 255 个字符")
    private String empName;

    @NotNull(message = "员工性别不能为空")
    @Min(value = 0, message = "性别取值为 1（男）或 0（女）")
    @Max(value = 1, message = "性别取值为 1（男）或 0（女）")
    private Integer empSex;

    @Size(max = 255, message = "员工地址长度不能超过 255 个字符")
    private String empAddress;

    @NotNull(message = "员工年龄不能为空")
    @Min(value = 16, message = "年龄最小为 16 岁")
    @Max(value = 100, message = "年龄最大为 100 岁")
    private Integer empAge;

    @NotNull(message = "员工工资不能为空")
    @DecimalMin(value = "0", message = "工资不能为负数")
    @Digits(integer = 8, fraction = 2, message = "工资最多 8 位整数、2 位小数")
    private BigDecimal empSalary;

    /** 员工生日，格式 yyyy-MM-dd HH:mm:ss，可为空 */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime empBirth;

    @NotNull(message = "所属部门不能为空")
    private Integer deptId;
}