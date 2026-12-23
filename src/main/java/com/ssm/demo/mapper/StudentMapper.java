package com.ssm.demo.mapper;

import com.ssm.demo.domain.Student;
import com.ssm.demo.vo.StudentVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 学生表 student 的数据访问接口。
 */
@Mapper
public interface StudentMapper {

    /** 按关键字 + 班级分页查询（关联班级名称，配合 PageHelper 使用） */
    List<StudentVO> selectByPage(@Param("keyword") String keyword, @Param("cId") Integer cId);

    /** 按学号查询（包含班级名称） */
    StudentVO selectById(String stuId);

    /** 新增 */
    int insert(Student student);

    /** 按学号更新 */
    int updateById(Student student);

    /** 按学号删除 */
    int deleteById(String stuId);

    /** 统计某个班级下的学生人数（删除班级前校验） */
    int countByCId(Integer cId);
}