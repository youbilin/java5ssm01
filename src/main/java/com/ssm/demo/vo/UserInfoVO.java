package com.ssm.demo.vo;

import com.ssm.demo.domain.UserInfo;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 用户信息视图对象：对外返回时剔除密码字段。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInfoVO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Integer userid;
    private String username;
    private String remark;

    public static UserInfoVO from(UserInfo userInfo) {
        if (userInfo == null) {
            return null;
        }
        return new UserInfoVO(userInfo.getUserid(), userInfo.getUsername(), userInfo.getRemark());
    }
}