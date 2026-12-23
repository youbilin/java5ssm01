package com.ssm.demo.mapper;

import com.ssm.demo.domain.Classes;
import com.ssm.demo.vo.ClassesVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 班级表 classes 的数据访问接口。
 */
@Mapper
public interface ClassesMapper {

    /** 按关键字分页查询（附带学生人数，配合 PageHelper 使用） */
    List<ClassesVO> selectByPage(@Param("keyword") String keyword);

    /** 查询全部班级（下拉选项） */
    List<Classes> selectAll();

    /** 按主键查询 */
    Classes selectById(Integer cId);

    /** 新增（自增主键回写 cId） */
    int insert(Classes classes);

    /** 按主键更新 */
    int updateById(Classes classes);

    /** 按主键删除 */
    int deleteById(Integer cId);
}