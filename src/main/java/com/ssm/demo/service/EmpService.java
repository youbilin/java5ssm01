package com.ssm.demo.service;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.dto.EmpDTO;
import com.ssm.demo.dto.EmpQueryDTO;
import com.ssm.demo.vo.EmpVO;

/**
 * 员工业务接口。
 */
public interface EmpService {

    /** 分页 + 关键字 + 部门筛选查询 */
    PageResult<EmpVO> page(EmpQueryDTO query);

    /** 按编号查询 */
    EmpVO getById(Integer empId);

    /** 新增员工（部门不存在时抛出业务异常） */
    EmpVO create(EmpDTO dto);

    /** 修改员工（员工或部门不存在时抛出业务异常） */
    EmpVO update(EmpDTO dto);

    /** 删除员工 */
    void delete(Integer empId);
}