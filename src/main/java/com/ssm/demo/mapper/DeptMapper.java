package com.ssm.demo.mapper;

import com.ssm.demo.domain.Dept;
import com.ssm.demo.vo.DeptVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 部门表 dept 的数据访问接口。
 */
@Mapper
public interface DeptMapper {

    /** 按关键字分页查询（附带员工人数，配合 PageHelper 使用） */
    List<DeptVO> selectByPage(@Param("keyword") String keyword);

    /** 查询全部部门（下拉选项） */
    List<Dept> selectAll();

    /** 按主键查询 */
    Dept selectById(Integer deptId);

    /** 新增（自增主键回写 deptId） */
    int insert(Dept dept);

    /** 按主键更新 */
    int updateById(Dept dept);

    /** 按主键删除 */
    int deleteById(Integer deptId);

    /** 统计某部门下的员工人数（删除部门前校验） */
    int countByDeptId(Integer deptId);
}