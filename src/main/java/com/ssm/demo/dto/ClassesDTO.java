package com.ssm.demo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.io.Serializable;

/**
 * 班级新增 / 修改请求参数。
 */
@Data
public class ClassesDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 班级编号（修改时必填） */
    @JsonProperty("cId")
    private Integer cId;

    @NotBlank(message = "班级名称不能为空")
    @Size(max = 30, message = "班级名称长度不能超过 30 个字符")
    private String className;

    @NotBlank(message = "班级代码不能为空")
    @Size(max = 30, message = "班级代码长度不能超过 30 个字符")
    private String classCode;

    @Size(max = 60, message = "上课地点长度不能超过 60 个字符")
    private String location;
}