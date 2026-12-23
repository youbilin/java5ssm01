package com.ssm.demo.service.impl;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.UserInfo;
import com.ssm.demo.dto.LoginDTO;
import com.ssm.demo.dto.RegisterDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.dto.UserUpdateDTO;
import com.ssm.demo.mapper.UserInfoMapper;
import com.ssm.demo.service.UserInfoService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

/**
 * 用户业务实现。
 */
@Service
public class UserInfoServiceImpl implements UserInfoService {

    @Resource
    private UserInfoMapper userInfoMapper;

    @Override
    public UserInfo login(LoginDTO loginDTO) {
        return userInfoMapper.login(loginDTO.getUsername().trim(), loginDTO.getPassword());
    }

    @Override
    public UserInfo getById(Integer userid) {
        return userInfoMapper.selectByPrimaryKey(userid);
    }

    @Override
    public UserInfo getByUsername(String username) {
        return userInfoMapper.selectByName(username);
    }

    @Override
    public List<UserInfo> listAll() {
        return userInfoMapper.selectAll();
    }

    @Override
    public PageResult<UserInfo> page(PageQueryDTO query) {
        String keyword = StringUtils.hasText(query.getKeyword()) ? query.getKeyword().trim() : null;
        PageHelper.startPage(query.getPageNum(), query.getPageSize());
        List<UserInfo> list = userInfoMapper.selectByPage(keyword);
        PageInfo<UserInfo> pageInfo = new PageInfo<>(list);
        return new PageResult<>(pageInfo.getTotal(), list);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public UserInfo create(RegisterDTO dto) {
        String username = dto.getUsername().trim();
        if (userInfoMapper.selectByName(username) != null) {
            throw new BusinessException("注册失败！用户名已存在");
        }
        UserInfo userInfo = new UserInfo();
        userInfo.setUsername(username);
        userInfo.setPassword(dto.getPassword());
        userInfo.setRemark(dto.getRemark());
        userInfoMapper.insert(userInfo);
        return userInfo;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public UserInfo update(UserUpdateDTO dto) {
        UserInfo userInfo = userInfoMapper.selectByPrimaryKey(dto.getUserid());
        if (userInfo == null) {
            throw new BusinessException("修改失败！用户不存在");
        }
        if (StringUtils.hasText(dto.getUsername())) {
            String newUsername = dto.getUsername().trim();
            if (!newUsername.equals(userInfo.getUsername())) {
                UserInfo sameNameUser = userInfoMapper.selectByName(newUsername);
                if (sameNameUser != null) {
                    throw new BusinessException("修改失败！用户名已存在");
                }
                userInfo.setUsername(newUsername);
            }
        }
        if (StringUtils.hasText(dto.getPassword())) {
            userInfo.setPassword(dto.getPassword());
        }
        if (dto.getRemark() != null) {
            userInfo.setRemark(dto.getRemark());
        }
        userInfoMapper.updateByPrimaryKey(userInfo);
        return userInfo;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Integer userid) {
        if (userInfoMapper.selectByPrimaryKey(userid) == null) {
            throw new BusinessException("删除失败！用户不存在");
        }
        userInfoMapper.deleteByPrimaryKey(userid);
    }
}