package com.ssm.demo.domain;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.io.Serializable;

/**
 * 用户实体，对应数据库表 userinfo。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInfo implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 用户编号（主键，自增） */
    private Integer userid;

    /** 登录名 */
    private String username;

    /** 密码（不参与 toString，避免日志泄露） */
    @ToString.Exclude
    private String password;

    /** 备注 */
    private String remark;
}