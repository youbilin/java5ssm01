package com.ssm.demo.service;

import com.github.pagehelper.PageHelper;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.UserInfo;
import com.ssm.demo.dto.RegisterDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.dto.UserUpdateDTO;
import com.ssm.demo.mapper.UserInfoMapper;
import com.ssm.demo.service.impl.UserInfoServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

/**
 * 业务层单元测试：Mock Mapper，不依赖数据库。
 */
@ExtendWith(MockitoExtension.class)
class UserInfoServiceImplTest {

    @Mock
    private UserInfoMapper userInfoMapper;

    @InjectMocks
    private UserInfoServiceImpl userInfoService;

    @Test
    void create_whenUsernameExists_shouldThrowBusinessException() {
        RegisterDTO dto = new RegisterDTO();
        dto.setUsername("admin");
        dto.setPassword("123456");
        given(userInfoMapper.selectByName("admin")).willReturn(new UserInfo(1, "admin", "admin123", "管理员"));

        BusinessException ex = assertThrows(BusinessException.class, () -> userInfoService.create(dto));

        assertEquals("注册失败！用户名已存在", ex.getMessage());
        verify(userInfoMapper, never()).insert(any(UserInfo.class));
    }

    @Test
    void create_shouldTrimUsernameAndInsert() {
        RegisterDTO dto = new RegisterDTO();
        dto.setUsername("  tom  ");
        dto.setPassword("123456");
        dto.setRemark("新用户");
        given(userInfoMapper.selectByName("tom")).willReturn(null);

        userInfoService.create(dto);

        ArgumentCaptor<UserInfo> captor = ArgumentCaptor.forClass(UserInfo.class);
        verify(userInfoMapper).insert(captor.capture());
        assertEquals("tom", captor.getValue().getUsername());
        assertEquals("123456", captor.getValue().getPassword());
        assertEquals("新用户", captor.getValue().getRemark());
    }

    @Test
    void update_whenUserNotExists_shouldThrowBusinessException() {
        UserUpdateDTO dto = new UserUpdateDTO();
        dto.setUserid(999);
        dto.setRemark("x");
        given(userInfoMapper.selectByPrimaryKey(999)).willReturn(null);

        BusinessException ex = assertThrows(BusinessException.class, () -> userInfoService.update(dto));

        assertEquals("修改失败！用户不存在", ex.getMessage());
    }

    @Test
    void update_whenNewUsernameTaken_shouldThrowBusinessException() {
        UserUpdateDTO dto = new UserUpdateDTO();
        dto.setUserid(2);
        dto.setUsername("admin");
        given(userInfoMapper.selectByPrimaryKey(2)).willReturn(new UserInfo(2, "tom", "123456", null));
        given(userInfoMapper.selectByName("admin")).willReturn(new UserInfo(1, "admin", "admin123", "管理员"));

        BusinessException ex = assertThrows(BusinessException.class, () -> userInfoService.update(dto));

        assertEquals("修改失败！用户名已存在", ex.getMessage());
        verify(userInfoMapper, never()).updateByPrimaryKey(any(UserInfo.class));
    }

    @Test
    void update_shouldKeepFieldsThatAreNull() {
        UserUpdateDTO dto = new UserUpdateDTO();
        dto.setUserid(2);
        dto.setRemark("新备注");
        given(userInfoMapper.selectByPrimaryKey(2)).willReturn(new UserInfo(2, "tom", "123456", "旧备注"));

        UserInfo updated = userInfoService.update(dto);

        assertEquals("tom", updated.getUsername());
        assertEquals("123456", updated.getPassword());
        assertEquals("新备注", updated.getRemark());
        verify(userInfoMapper).updateByPrimaryKey(updated);
    }

    @Test
    void delete_whenUserNotExists_shouldThrowBusinessException() {
        given(userInfoMapper.selectByPrimaryKey(999)).willReturn(null);

        BusinessException ex = assertThrows(BusinessException.class, () -> userInfoService.delete(999));

        assertEquals("删除失败！用户不存在", ex.getMessage());
        verify(userInfoMapper, never()).deleteByPrimaryKey(999);
    }

    @Test
    void page_shouldReturnTotalAndList() {
        PageQueryDTO query = new PageQueryDTO();
        query.setKeyword("  admin ");
        given(userInfoMapper.selectByPage("admin")).willReturn(Arrays.asList(
                new UserInfo(1, "admin", "admin123", "管理员"),
                new UserInfo(3, "李宇", "admin", "管理员")));

        try {
            PageResult<UserInfo> result = userInfoService.page(query);

            assertEquals(2, result.getList().size());
            assertEquals(2L, result.getTotal());
            verify(userInfoMapper).selectByPage("admin");
        } finally {
            // 单元测试中 Mapper 是 Mock，PageHelper 拦截器不会执行清理，这里手动清理 ThreadLocal
            PageHelper.clearPage();
        }
    }
}