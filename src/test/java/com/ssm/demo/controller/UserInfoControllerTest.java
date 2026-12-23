package com.ssm.demo.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.UserInfo;
import com.ssm.demo.dto.LoginDTO;
import com.ssm.demo.dto.RegisterDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.dto.UserUpdateDTO;
import com.ssm.demo.service.UserInfoService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.BDDMockito.willThrow;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 控制器层测试：只加载 Web 层，Service 使用 Mock，不依赖数据库。
 */
@WebMvcTest(UserInfoController.class)
class UserInfoControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserInfoService userInfoService;

    @Test
    void queryUserInfo_shouldReturnUserWithoutPassword() throws Exception {
        given(userInfoService.getById(1)).willReturn(new UserInfo(1, "admin", "admin123", "管理员"));

        mockMvc.perform(get("/user/query").param("userId", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("查询成功！"))
                .andExpect(jsonPath("$.data.userid").value(1))
                .andExpect(jsonPath("$.data.username").value("admin"))
                .andExpect(jsonPath("$.data.remark").value("管理员"))
                .andExpect(jsonPath("$.data.password").doesNotExist());
    }

    @Test
    void queryUserInfo_whenUserNotExists_shouldReturnFail() throws Exception {
        given(userInfoService.getById(999)).willReturn(null);

        mockMvc.perform(get("/user/query").param("userId", "999"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value("查询失败！用户不存在"));
    }

    @Test
    void queryUserInfo_whenMissingParam_shouldReturnFail() throws Exception {
        mockMvc.perform(get("/user/query"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("缺少必要参数")));
    }

    @Test
    void getUserById_shouldReturnUser() throws Exception {
        given(userInfoService.getById(3)).willReturn(new UserInfo(3, "李宇", "admin", "管理员"));

        mockMvc.perform(get("/user/3"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.data.username").value("李宇"))
                .andExpect(jsonPath("$.data.password").doesNotExist());
    }

    @Test
    void getUserById_whenIdIsNotNumber_shouldReturnFail() throws Exception {
        mockMvc.perform(get("/user/abc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("参数类型错误")));
    }

    @Test
    void loginByGet_shouldReturnUser() throws Exception {
        given(userInfoService.login(any(LoginDTO.class)))
                .willReturn(new UserInfo(1, "admin", "admin123", "管理员"));

        mockMvc.perform(get("/user/login").param("username", "admin").param("password", "admin123"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("登录成功！"))
                .andExpect(jsonPath("$.data.userid").value(1))
                .andExpect(jsonPath("$.data.password").doesNotExist());
    }

    @Test
    void loginByJson_whenPasswordWrong_shouldReturnFail() throws Exception {
        given(userInfoService.login(any(LoginDTO.class))).willReturn(null);

        mockMvc.perform(post("/user/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"wrong\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value("登录失败！用户名或密码错误"));
    }

    @Test
    void registerByGet_whenPasswordMissing_shouldReturnValidationError() throws Exception {
        mockMvc.perform(get("/user/register").param("username", "tom"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("参数校验失败")))
                .andExpect(jsonPath("$.msg").value(containsString("密码不能为空")));
    }

    @Test
    void registerByJson_shouldReturnCreatedUser() throws Exception {
        given(userInfoService.create(any(RegisterDTO.class)))
                .willReturn(new UserInfo(52, "tom", "123456", "新用户"));

        mockMvc.perform(post("/user/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"tom\",\"password\":\"123456\",\"remark\":\"新用户\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("注册成功！"))
                .andExpect(jsonPath("$.data.userid").value(52))
                .andExpect(jsonPath("$.data.username").value("tom"))
                .andExpect(jsonPath("$.data.password").doesNotExist());
    }

    @Test
    void registerByJson_whenUsernameExists_shouldReturnBusinessError() throws Exception {
        given(userInfoService.create(any(RegisterDTO.class)))
                .willThrow(new BusinessException("注册失败！用户名已存在"));

        mockMvc.perform(post("/user/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value("注册失败！用户名已存在"));
    }

    @Test
    void list_shouldReturnPageResult() throws Exception {
        UserInfo admin = new UserInfo(1, "admin", "admin123", "管理员");
        UserInfo jack = new UserInfo(50, "jack", "123123", "管理员");
        given(userInfoService.page(any(PageQueryDTO.class)))
                .willReturn(new PageResult<>(2L, Arrays.asList(admin, jack)));

        mockMvc.perform(get("/user/list").param("pageNum", "1").param("pageSize", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.count").value(2))
                .andExpect(jsonPath("$.data", hasSize(2)))
                .andExpect(jsonPath("$.data[0].username").value("admin"))
                .andExpect(jsonPath("$.data[0].password").doesNotExist());
    }

    @Test
    void list_whenPageSizeTooLarge_shouldReturnValidationError() throws Exception {
        mockMvc.perform(get("/user/list").param("pageSize", "1000"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("每页条数最大为 100")));
    }

    @Test
    void update_shouldReturnUpdatedUser() throws Exception {
        given(userInfoService.update(any(UserUpdateDTO.class)))
                .willReturn(new UserInfo(1, "admin", "admin123", "超级管理员"));

        mockMvc.perform(put("/user")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"userid\":1,\"remark\":\"超级管理员\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("修改成功！"))
                .andExpect(jsonPath("$.data.remark").value("超级管理员"))
                .andExpect(jsonPath("$.data.password").doesNotExist());
    }

    @Test
    void update_whenUserIdMissing_shouldReturnValidationError() throws Exception {
        mockMvc.perform(put("/user")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"remark\":\"没有编号\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("用户编号不能为空")));
    }

    @Test
    void delete_shouldReturnSuccess() throws Exception {
        mockMvc.perform(delete("/user/50"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("删除成功！"));

        verify(userInfoService).delete(50);
    }

    @Test
    void delete_whenUserNotExists_shouldReturnBusinessError() throws Exception {
        willThrow(new BusinessException("删除失败！用户不存在")).given(userInfoService).delete(999);

        mockMvc.perform(delete("/user/999"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value("删除失败！用户不存在"));
    }

    @Test
    void loginByJson_whenBodyIsNotJson_shouldReturnReadableError() throws Exception {
        mockMvc.perform(post("/user/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("not-json"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("请求体格式错误")));
    }
}