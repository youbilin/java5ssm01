package com.ssm.demo.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.io.Serializable;

/**
 * 注册 / 新增用户请求参数。
 */
@Data
public class RegisterDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    @NotBlank(message = "用户名不能为空")
    @Size(min = 2, max = 30, message = "用户名长度需在 2-30 个字符之间")
    private String username;

    @NotBlank(message = "密码不能为空")
    @Size(min = 3, max = 30, message = "密码长度需在 3-30 个字符之间")
    private String password;

    @Size(max = 100, message = "备注长度不能超过 100 个字符")
    private String remark;
}