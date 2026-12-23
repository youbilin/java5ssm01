package com.ssm.demo.service;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.domain.UserInfo;
import com.ssm.demo.dto.LoginDTO;
import com.ssm.demo.dto.RegisterDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.dto.UserUpdateDTO;

import java.util.List;

/**
 * 用户业务接口。
 */
public interface UserInfoService {

    /** 登录校验，成功返回用户，失败返回 null */
    UserInfo login(LoginDTO loginDTO);

    /** 按主键查询 */
    UserInfo getById(Integer userid);

    /** 按用户名查询 */
    UserInfo getByUsername(String username);

    /** 查询全部用户 */
    List<UserInfo> listAll();

    /** 分页 + 关键字查询 */
    PageResult<UserInfo> page(PageQueryDTO query);

    /** 注册 / 新增用户（用户名重复时抛出业务异常） */
    UserInfo create(RegisterDTO dto);

    /** 修改用户（不存在时抛出业务异常） */
    UserInfo update(UserUpdateDTO dto);

    /** 删除用户（不存在时抛出业务异常） */
    void delete(Integer userid);
}