package com.ssm.demo.mapper;

import com.ssm.demo.domain.Emp;
import com.ssm.demo.vo.EmpVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 员工表 emp 的数据访问接口。
 */
@Mapper
public interface EmpMapper {

    /** 按关键字 + 部门分页查询（关联部门名称，配合 PageHelper 使用） */
    List<EmpVO> selectByPage(@Param("keyword") String keyword, @Param("deptId") Integer deptId);

    /** 按编号查询（包含部门名称） */
    EmpVO selectById(Integer empId);

    /** 新增（自增主键回写 empId） */
    int insert(Emp emp);

    /** 按编号更新 */
    int updateById(Emp emp);

    /** 按编号删除 */
    int deleteById(Integer empId);
}