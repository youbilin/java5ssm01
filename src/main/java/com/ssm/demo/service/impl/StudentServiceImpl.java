package com.ssm.demo.service.impl;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.exception.BusinessException;
import com.ssm.demo.domain.Student;
import com.ssm.demo.dto.StudentDTO;
import com.ssm.demo.dto.StudentQueryDTO;
import com.ssm.demo.mapper.ClassesMapper;
import com.ssm.demo.mapper.StudentMapper;
import com.ssm.demo.service.StudentService;
import com.ssm.demo.vo.StudentVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import javax.annotation.Resource;
import java.util.List;

/**
 * 学生业务实现。
 */
@Service
public class StudentServiceImpl implements StudentService {

    @Resource
    private StudentMapper studentMapper;

    @Resource
    private ClassesMapper classesMapper;

    @Override
    public PageResult<StudentVO> page(StudentQueryDTO query) {
        String keyword = StringUtils.hasText(query.getKeyword()) ? query.getKeyword().trim() : null;
        PageHelper.startPage(query.getPageNum(), query.getPageSize());
        List<StudentVO> list = studentMapper.selectByPage(keyword, query.getCId());
        PageInfo<StudentVO> pageInfo = new PageInfo<>(list);
        return new PageResult<>(pageInfo.getTotal(), list);
    }

    @Override
    public StudentVO getById(String stuId) {
        return studentMapper.selectById(stuId);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public StudentVO create(StudentDTO dto) {
        String stuId = dto.getStuId().trim();
        if (studentMapper.selectById(stuId) != null) {
            throw new BusinessException("新增失败！学号已存在");
        }
        checkClassExists(dto.getCId(), "新增失败！所选班级不存在");
        Student student = new Student();
        student.setStuId(stuId);
        applyDto(student, dto);
        studentMapper.insert(student);
        return studentMapper.selectById(stuId);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public StudentVO update(StudentDTO dto) {
        if (!StringUtils.hasText(dto.getStuId())) {
            throw new BusinessException("修改失败！学号不能为空");
        }
        String stuId = dto.getStuId().trim();
        if (studentMapper.selectById(stuId) == null) {
            throw new BusinessException("修改失败！学生不存在");
        }
        checkClassExists(dto.getCId(), "修改失败！所选班级不存在");
        Student student = new Student();
        student.setStuId(stuId);
        applyDto(student, dto);
        studentMapper.updateById(student);
        return studentMapper.selectById(stuId);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(String stuId) {
        if (studentMapper.selectById(stuId) == null) {
            throw new BusinessException("删除失败！学生不存在");
        }
        studentMapper.deleteById(stuId);
    }

    private void applyDto(Student student, StudentDTO dto) {
        student.setStuName(dto.getStuName().trim());
        student.setAge(dto.getAge());
        student.setTel(dto.getTel().trim());
        student.setSex(dto.getSex());
        student.setAddress(dto.getAddress().trim());
        student.setCId(dto.getCId());
    }

    private void checkClassExists(Integer cId, String message) {
        if (classesMapper.selectById(cId) == null) {
            throw new BusinessException(message);
        }
    }
}