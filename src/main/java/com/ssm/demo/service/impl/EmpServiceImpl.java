package com.ssm.demo.service.impl;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.Emp;
import com.ssm.demo.dto.EmpDTO;
import com.ssm.demo.dto.EmpQueryDTO;
import com.ssm.demo.mapper.DeptMapper;
import com.ssm.demo.mapper.EmpMapper;
import com.ssm.demo.service.EmpService;
import com.ssm.demo.vo.EmpVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

/**
 * 员工业务实现。
 */
@Service
public class EmpServiceImpl implements EmpService {

    @Resource
    private EmpMapper empMapper;

    @Resource
    private DeptMapper deptMapper;

    @Override
    public PageResult<EmpVO> page(EmpQueryDTO query) {
        String keyword = StringUtils.hasText(query.getKeyword()) ? query.getKeyword().trim() : null;
        PageHelper.startPage(query.getPageNum(), query.getPageSize());
        List<EmpVO> list = empMapper.selectByPage(keyword, query.getDeptId());
        PageInfo<EmpVO> pageInfo = new PageInfo<>(list);
        return new PageResult<>(pageInfo.getTotal(), list);
    }

    @Override
    public EmpVO getById(Integer empId) {
        return empMapper.selectById(empId);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public EmpVO create(EmpDTO dto) {
        checkDeptExists(dto.getDeptId(), "新增失败！所选部门不存在");
        Emp emp = new Emp();
        applyDto(emp, dto);
        empMapper.insert(emp);
        return empMapper.selectById(emp.getEmpId());
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public EmpVO update(EmpDTO dto) {
        if (dto.getEmpId() == null) {
            throw new BusinessException("修改失败！员工编号不能为空");
        }
        if (empMapper.selectById(dto.getEmpId()) == null) {
            throw new BusinessException("修改失败！员工不存在");
        }
        checkDeptExists(dto.getDeptId(), "修改失败！所选部门不存在");
        Emp emp = new Emp();
        emp.setEmpId(dto.getEmpId());
        applyDto(emp, dto);
        empMapper.updateById(emp);
        return empMapper.selectById(emp.getEmpId());
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Integer empId) {
        if (empMapper.selectById(empId) == null) {
            throw new BusinessException("删除失败！员工不存在");
        }
        empMapper.deleteById(empId);
    }

    private void applyDto(Emp emp, EmpDTO dto) {
        emp.setEmpName(dto.getEmpName().trim());
        emp.setEmpSex(dto.getEmpSex());
        emp.setEmpAddress(dto.getEmpAddress());
        emp.setEmpAge(dto.getEmpAge());
        emp.setEmpSalary(dto.getEmpSalary());
        emp.setEmpBirth(dto.getEmpBirth());
        emp.setDeptId(dto.getDeptId());
    }

    private void checkDeptExists(Integer deptId, String message) {
        if (deptMapper.selectById(deptId) == null) {
            throw new BusinessException(message);
        }
    }
}