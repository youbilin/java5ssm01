package com.ssm.demo.mapper;

import com.ssm.demo.vo.ClassStatVO;
import com.ssm.demo.vo.DeptStatVO;
import com.ssm.demo.vo.GenderStatVO;
import org.apache.ibatis.annotations.Mapper;

import java.math.BigDecimal;
import java.util.List;

/**
 * 数据看板统计查询接口。
 */
@Mapper
public interface DashboardMapper {

    long countUsers();

    long countClasses();

    long countStudents();

    long countDepts();

    long countEmps();

    /** 薪资合计（无数据时返回 0） */
    BigDecimal sumSalary();

    /** 平均薪资（无数据时返回 0） */
    BigDecimal avgSalary();

    /** 按部门统计员工人数与薪资（包含没有员工的部门） */
    List<DeptStatVO> selectDeptStats();

    /** 按班级统计学生人数（包含没有学生的班级） */
    List<ClassStatVO> selectClassStats();

    /** 学生性别分布 */
    GenderStatVO selectStudentGender();
}