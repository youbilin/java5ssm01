package com.ssm.demo.mapper;

import com.ssm.demo.domain.UserInfo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 用户表 userinfo 的数据访问接口，对应 resources/mappers/UserInfoMapper.xml。
 */
@Mapper
public interface UserInfoMapper {

    /** 按用户名 + 密码登录查询 */
    UserInfo login(@Param("username") String username, @Param("password") String password);

    /** 按主键删除 */
    int deleteByPrimaryKey(Integer userid);

    /** 新增（自增主键回写到 userid 字段） */
    int insert(UserInfo record);

    /** 按主键查询 */
    UserInfo selectByPrimaryKey(Integer userid);

    /** 按用户名精确查询 */
    UserInfo selectByName(String userName);

    /** 查询全部（按 userId 升序） */
    List<UserInfo> selectAll();

    /** 按关键字分页查询（配合 PageHelper 使用） */
    List<UserInfo> selectByPage(@Param("keyword") String keyword);

    /** 按主键更新 */
    int updateByPrimaryKey(UserInfo record);
}