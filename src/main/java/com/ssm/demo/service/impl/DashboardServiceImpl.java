package com.ssm.demo.service.impl;

import com.ssm.demo.mapper.DashboardMapper;
import com.ssm.demo.service.DashboardService;
import com.ssm.demo.vo.DashboardVO;
import com.ssm.demo.vo.GenderStatVO;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.math.BigDecimal;

/**
 * 数据看板业务实现。
 */
@Service
public class DashboardServiceImpl implements DashboardService {

    @Resource
    private DashboardMapper dashboardMapper;

    @Override
    public DashboardVO stats() {
        DashboardVO vo = new DashboardVO();
        vo.setUserCount(dashboardMapper.countUsers());
        vo.setClassCount(dashboardMapper.countClasses());
        vo.setStudentCount(dashboardMapper.countStudents());
        vo.setDeptCount(dashboardMapper.countDepts());
        vo.setEmpCount(dashboardMapper.countEmps());

        BigDecimal totalSalary = dashboardMapper.sumSalary();
        BigDecimal avgSalary = dashboardMapper.avgSalary();
        vo.setTotalSalary(totalSalary == null ? BigDecimal.ZERO : totalSalary);
        vo.setAvgSalary(avgSalary == null ? BigDecimal.ZERO : avgSalary);

        vo.setDeptStats(dashboardMapper.selectDeptStats());
        vo.setClassStats(dashboardMapper.selectClassStats());

        GenderStatVO gender = dashboardMapper.selectStudentGender();
        if (gender == null) {
            gender = new GenderStatVO();
            gender.setMale(0L);
            gender.setFemale(0L);
        }
        vo.setStudentGender(gender);
        return vo;
    }
}