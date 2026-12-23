package com.ssm.demo.service.impl;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.Classes;
import com.ssm.demo.dto.ClassesDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.mapper.ClassesMapper;
import com.ssm.demo.mapper.StudentMapper;
import com.ssm.demo.service.ClassesService;
import com.ssm.demo.vo.ClassesVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

/**
 * 班级业务实现。
 */
@Service
public class ClassesServiceImpl implements ClassesService {

    @Resource
    private ClassesMapper classesMapper;

    @Resource
    private StudentMapper studentMapper;

    @Override
    public PageResult<ClassesVO> page(PageQueryDTO query) {
        String keyword = StringUtils.hasText(query.getKeyword()) ? query.getKeyword().trim() : null;
        PageHelper.startPage(query.getPageNum(), query.getPageSize());
        List<ClassesVO> list = classesMapper.selectByPage(keyword);
        PageInfo<ClassesVO> pageInfo = new PageInfo<>(list);
        return new PageResult<>(pageInfo.getTotal(), list);
    }

    @Override
    public List<Classes> listOptions() {
        return classesMapper.selectAll();
    }

    @Override
    public Classes getById(Integer cId) {
        return classesMapper.selectById(cId);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public Classes create(ClassesDTO dto) {
        Classes classes = new Classes();
        classes.setClassName(dto.getClassName().trim());
        classes.setClassCode(dto.getClassCode().trim());
        classes.setLocation(dto.getLocation());
        classesMapper.insert(classes);
        return classes;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public Classes update(ClassesDTO dto) {
        if (dto.getCId() == null) {
            throw new BusinessException("修改失败！班级编号不能为空");
        }
        Classes existing = classesMapper.selectById(dto.getCId());
        if (existing == null) {
            throw new BusinessException("修改失败！班级不存在");
        }
        existing.setClassName(dto.getClassName().trim());
        existing.setClassCode(dto.getClassCode().trim());
        existing.setLocation(dto.getLocation());
        classesMapper.updateById(existing);
        return existing;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Integer cId) {
        if (classesMapper.selectById(cId) == null) {
            throw new BusinessException("删除失败！班级不存在");
        }
        if (studentMapper.countByCId(cId) > 0) {
            throw new BusinessException("删除失败！该班级下还有学生，请先删除或转移学生");
        }
        classesMapper.deleteById(cId);
    }
}