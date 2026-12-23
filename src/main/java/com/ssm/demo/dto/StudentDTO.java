package com.ssm.demo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;
import java.io.Serializable;

/**
 * 学生新增 / 修改请求参数。
 */
@Data
public class StudentDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    @NotBlank(message = "学号不能为空")
    @Size(max = 30, message = "学号长度不能超过 30 个字符")
    private String stuId;

    @NotBlank(message = "姓名不能为空")
    @Size(max = 30, message = "姓名长度不能超过 30 个字符")
    private String stuName;

    @NotNull(message = "年龄不能为空")
    @Min(value = 1, message = "年龄最小为 1 岁")
    @Max(value = 150, message = "年龄最大为 150 岁")
    private Integer age;

    @NotBlank(message = "联系电话不能为空")
    @Pattern(regexp = "^1[3-9]\\d{9}$", message = "手机号格式不正确")
    private String tel;

    @NotBlank(message = "性别不能为空")
    @Pattern(regexp = "^[男女]$", message = "性别只能为男或女")
    private String sex;

    @NotBlank(message = "家庭住址不能为空")
    @Size(max = 50, message = "家庭住址长度不能超过 50 个字符")
    private String address;

    @NotNull(message = "所属班级不能为空")
    @JsonProperty("cId")
    private Integer cId;
}