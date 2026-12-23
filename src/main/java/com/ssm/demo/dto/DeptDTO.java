package com.ssm.demo.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.io.Serializable;

/**
 * 部门新增 / 修改请求参数。
 */
@Data
public class DeptDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 部门编号（修改时必填） */
    private Integer deptId;

    @NotBlank(message = "部门名称不能为空")
    @Size(max = 255, message = "部门名称长度不能超过 255 个字符")
    private String deptName;

    @Size(max = 255, message = "部门备注长度不能超过 255 个字符")
    private String deptRemark;
}