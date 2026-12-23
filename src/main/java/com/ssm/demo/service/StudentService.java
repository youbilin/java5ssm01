package com.ssm.demo.service;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.dto.StudentDTO;
import com.ssm.demo.dto.StudentQueryDTO;
import com.ssm.demo.vo.StudentVO;

/**
 * 学生业务接口。
 */
public interface StudentService {

    /** 分页 + 关键字 + 班级筛选查询 */
    PageResult<StudentVO> page(StudentQueryDTO query);

    /** 按学号查询 */
    StudentVO getById(String stuId);

    /** 新增学生（学号重复或班级不存在时抛出业务异常） */
    StudentVO create(StudentDTO dto);

    /** 修改学生（学生不存在或班级不存在时抛出业务异常） */
    StudentVO update(StudentDTO dto);

    /** 删除学生 */
    void delete(String stuId);
}