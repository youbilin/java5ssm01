package com.ssm.demo.service.impl;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.Dept;
import com.ssm.demo.dto.DeptDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.mapper.DeptMapper;
import com.ssm.demo.service.DeptService;
import com.ssm.demo.vo.DeptVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

/**
 * 部门业务实现。
 */
@Service
public class DeptServiceImpl implements DeptService {

    @Resource
    private DeptMapper deptMapper;

    @Override
    public PageResult<DeptVO> page(PageQueryDTO query) {
        String keyword = StringUtils.hasText(query.getKeyword()) ? query.getKeyword().trim() : null;
        PageHelper.startPage(query.getPageNum(), query.getPageSize());
        List<DeptVO> list = deptMapper.selectByPage(keyword);
        PageInfo<DeptVO> pageInfo = new PageInfo<>(list);
        return new PageResult<>(pageInfo.getTotal(), list);
    }

    @Override
    public List<Dept> listOptions() {
        return deptMapper.selectAll();
    }

    @Override
    public Dept getById(Integer deptId) {
        return deptMapper.selectById(deptId);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public Dept create(DeptDTO dto) {
        Dept dept = new Dept();
        dept.setDeptName(dto.getDeptName().trim());
        dept.setDeptRemark(dto.getDeptRemark());
        deptMapper.insert(dept);
        return dept;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public Dept update(DeptDTO dto) {
        if (dto.getDeptId() == null) {
            throw new BusinessException("修改失败！部门编号不能为空");
        }
        Dept existing = deptMapper.selectById(dto.getDeptId());
        if (existing == null) {
            throw new BusinessException("修改失败！部门不存在");
        }
        existing.setDeptName(dto.getDeptName().trim());
        existing.setDeptRemark(dto.getDeptRemark());
        deptMapper.updateById(existing);
        return existing;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Integer deptId) {
        if (deptMapper.selectById(deptId) == null) {
            throw new BusinessException("删除失败！部门不存在");
        }
        if (deptMapper.countByDeptId(deptId) > 0) {
            throw new BusinessException("删除失败！该部门下还有员工，请先处理员工");
        }
        deptMapper.deleteById(deptId);
    }
}