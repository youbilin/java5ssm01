package com.ssm.demo.service;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.domain.Dept;
import com.ssm.demo.dto.DeptDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.vo.DeptVO;

import java.util.List;

/**
 * 部门业务接口。
 */
public interface DeptService {

    /** 分页 + 关键字查询（包含员工人数） */
    PageResult<DeptVO> page(PageQueryDTO query);

    /** 查询全部部门（下拉选项） */
    List<Dept> listOptions();

    /** 按主键查询 */
    Dept getById(Integer deptId);

    /** 新增部门 */
    Dept create(DeptDTO dto);

    /** 修改部门 */
    Dept update(DeptDTO dto);

    /** 删除部门（部门下存在员工时不允许删除） */
    void delete(Integer deptId);
}