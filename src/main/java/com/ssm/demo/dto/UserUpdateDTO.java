package com.ssm.demo.dto;

import lombok.Data;

import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import java.io.Serializable;

/**
 * 修改用户请求参数。
 * 除 userid 外均为可选：字段为 null 表示不修改。
 */
@Data
public class UserUpdateDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    @NotNull(message = "用户编号不能为空")
    private Integer userid;

    @Size(min = 2, max = 30, message = "用户名长度需在 2-30 个字符之间")
    private String username;

    @Size(min = 3, max = 30, message = "密码长度需在 3-30 个字符之间")
    private String password;

    @Size(max = 100, message = "备注长度不能超过 100 个字符")
    private String remark;
}