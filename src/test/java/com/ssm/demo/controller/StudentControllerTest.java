package com.ssm.demo.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.dto.StudentDTO;
import com.ssm.demo.dto.StudentQueryDTO;
import com.ssm.demo.service.StudentService;
import com.ssm.demo.vo.StudentVO;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Collections;

import static org.hamcrest.Matchers.containsString;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 学生控制器测试：Service 使用 Mock，不依赖数据库。
 */
@WebMvcTest(StudentController.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private StudentService studentService;

    @Test
    void list_withCIdFilter_shouldBindQueryAndReturnJson() throws Exception {
        StudentVO vo = new StudentVO();
        vo.setStuId("s001");
        vo.setStuName("李宇");
        vo.setAge(23);
        vo.setTel("13912345678");
        vo.setSex("男");
        vo.setAddress("荣成市广厦路");
        vo.setCId(1);
        vo.setClassName("java05");
        given(studentService.page(any(StudentQueryDTO.class))).willReturn(new PageResult<>(1L, Collections.singletonList(vo)));

        mockMvc.perform(get("/student/list").param("cId", "1").param("keyword", "李"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.count").value(1))
                .andExpect(jsonPath("$.data[0].stuId").value("s001"))
                .andExpect(jsonPath("$.data[0].cId").value(1))
                .andExpect(jsonPath("$.data[0].className").value("java05"));

        ArgumentCaptor<StudentQueryDTO> captor = ArgumentCaptor.forClass(StudentQueryDTO.class);
        verify(studentService).page(captor.capture());
        assertEquals(Integer.valueOf(1), captor.getValue().getCId());
        assertEquals("李", captor.getValue().getKeyword());
    }

    @Test
    void create_whenTelInvalid_shouldReturnValidationError() throws Exception {
        StudentDTO dto = new StudentDTO();
        dto.setStuId("s100");
        dto.setStuName("测试");
        dto.setAge(20);
        dto.setTel("12345");
        dto.setSex("男");
        dto.setAddress("测试地址");
        dto.setCId(1);

        mockMvc.perform(post("/student")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("参数校验失败")))
                .andExpect(jsonPath("$.msg").value(containsString("手机号格式不正确")));
    }

    @Test
    void create_whenStuIdExists_shouldReturnFail() throws Exception {
        StudentDTO dto = new StudentDTO();
        dto.setStuId("s001");
        dto.setStuName("李宇");
        dto.setAge(23);
        dto.setTel("13912345678");
        dto.setSex("男");
        dto.setAddress("荣成市广厦路");
        dto.setCId(1);
        given(studentService.create(any(StudentDTO.class))).willThrow(new BusinessException("新增失败！学号已存在"));

        mockMvc.perform(post("/student")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value("新增失败！学号已存在"));
    }

    @Test
    void delete_shouldReturnSuccess() throws Exception {
        mockMvc.perform(delete("/student/s001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("删除成功！"));

        verify(studentService).delete("s001");
    }
}