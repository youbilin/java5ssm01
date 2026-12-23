package com.ssm.demo.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.Classes;
import com.ssm.demo.dto.ClassesDTO;
import com.ssm.demo.service.ClassesService;
import com.ssm.demo.vo.ClassesVO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Collections;

import static org.hamcrest.Matchers.containsString;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.BDDMockito.willThrow;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 班级控制器测试：Service 使用 Mock，不依赖数据库。
 */
@WebMvcTest(ClassesController.class)
class ClassesControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private ClassesService classesService;

    @Test
    void list_shouldReturnPageWithStudentCount() throws Exception {
        ClassesVO vo = new ClassesVO();
        vo.setCId(1);
        vo.setClassName("java05");
        vo.setClassCode("java001");
        vo.setLocation("五楼509室");
        vo.setStudentCount(2);
        given(classesService.page(any())).willReturn(new PageResult<>(1L, Collections.singletonList(vo)));

        mockMvc.perform(get("/classes/list").param("pageNum", "1").param("pageSize", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.count").value(1))
                .andExpect(jsonPath("$.data[0].cId").value(1))
                .andExpect(jsonPath("$.data[0].className").value("java05"))
                .andExpect(jsonPath("$.data[0].studentCount").value(2));
    }

    @Test
    void create_shouldReturnCreatedClass() throws Exception {
        ClassesDTO dto = new ClassesDTO();
        dto.setClassName("java06");
        dto.setClassCode("java006");
        dto.setLocation("五楼510室");
        given(classesService.create(any(ClassesDTO.class))).willReturn(new Classes(5, "java06", "java006", "五楼510室"));

        mockMvc.perform(post("/classes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.msg").value("新增成功！"))
                .andExpect(jsonPath("$.data.cId").value(5));
    }

    @Test
    void create_whenNameBlank_shouldReturnValidationError() throws Exception {
        ClassesDTO dto = new ClassesDTO();
        dto.setClassName(" ");
        dto.setClassCode("java006");

        mockMvc.perform(post("/classes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("参数校验失败")))
                .andExpect(jsonPath("$.msg").value(containsString("班级名称不能为空")));
    }

    @Test
    void update_whenNotExists_shouldReturnFail() throws Exception {
        ClassesDTO dto = new ClassesDTO();
        dto.setCId(999);
        dto.setClassName("java06");
        dto.setClassCode("java006");
        given(classesService.update(any(ClassesDTO.class))).willThrow(new BusinessException("修改失败！班级不存在"));

        mockMvc.perform(put("/classes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value("修改失败！班级不存在"));
    }

    @Test
    void delete_whenClassHasStudents_shouldReturnFail() throws Exception {
        willThrow(new BusinessException("删除失败！该班级下还有学生，请先删除或转移学生"))
                .given(classesService).delete(1);

        mockMvc.perform(delete("/classes/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(0))
                .andExpect(jsonPath("$.msg").value(containsString("还有学生")));
    }

    @Test
    void options_shouldReturnClassList() throws Exception {
        given(classesService.listOptions()).willReturn(Collections.singletonList(new Classes(1, "java05", "java001", "五楼509室")));

        mockMvc.perform(get("/classes/options"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.data[0].cId").value(1))
                .andExpect(jsonPath("$.data[0].className").value("java05"));
    }
}