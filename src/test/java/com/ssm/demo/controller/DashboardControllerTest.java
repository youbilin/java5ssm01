package com.ssm.demo.controller;

import com.ssm.demo.service.DashboardService;
import com.ssm.demo.vo.ClassStatVO;
import com.ssm.demo.vo.DashboardVO;
import com.ssm.demo.vo.DeptStatVO;
import com.ssm.demo.vo.GenderStatVO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Collections;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 数据看板控制器测试。
 */
@WebMvcTest(DashboardController.class)
class DashboardControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DashboardService dashboardService;

    @Test
    void stats_shouldReturnAggregatedData() throws Exception {
        DeptStatVO deptStat = new DeptStatVO();
        deptStat.setDeptId(1);
        deptStat.setDeptName("开发一部");
        deptStat.setEmpCount(2L);
        deptStat.setTotalSalary(new BigDecimal("10000.00"));
        deptStat.setAvgSalary(new BigDecimal("5000.00"));

        ClassStatVO classStat = new ClassStatVO();
        classStat.setCId(1);
        classStat.setClassName("java05");
        classStat.setClassCode("java001");
        classStat.setStudentCount(2L);

        GenderStatVO gender = new GenderStatVO();
        gender.setMale(1L);
        gender.setFemale(1L);

        DashboardVO vo = new DashboardVO();
        vo.setUserCount(5L);
        vo.setClassCount(4L);
        vo.setStudentCount(2L);
        vo.setDeptCount(3L);
        vo.setEmpCount(6L);
        vo.setTotalSalary(new BigDecimal("3528676.00"));
        vo.setAvgSalary(new BigDecimal("588112.67"));
        vo.setDeptStats(Collections.singletonList(deptStat));
        vo.setClassStats(Arrays.asList(classStat));
        vo.setStudentGender(gender);
        given(dashboardService.stats()).willReturn(vo);

        mockMvc.perform(get("/dashboard/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(1))
                .andExpect(jsonPath("$.data.userCount").value(5))
                .andExpect(jsonPath("$.data.classCount").value(4))
                .andExpect(jsonPath("$.data.studentCount").value(2))
                .andExpect(jsonPath("$.data.empCount").value(6))
                .andExpect(jsonPath("$.data.totalSalary").value(3528676.00))
                .andExpect(jsonPath("$.data.deptStats[0].deptName").value("开发一部"))
                .andExpect(jsonPath("$.data.deptStats[0].empCount").value(2))
                .andExpect(jsonPath("$.data.classStats[0].cId").value(1))
                .andExpect(jsonPath("$.data.classStats[0].studentCount").value(2))
                .andExpect(jsonPath("$.data.studentGender.male").value(1))
                .andExpect(jsonPath("$.data.studentGender.female").value(1));
    }
}