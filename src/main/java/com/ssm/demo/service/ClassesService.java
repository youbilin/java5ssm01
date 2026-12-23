package com.ssm.demo.service;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.domain.Classes;
import com.ssm.demo.dto.ClassesDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.vo.ClassesVO;

import java.util.List;

/**
 * 班级业务接口。
 */
public interface ClassesService {

    /** 分页 + 关键字查询（包含学生人数） */
    PageResult<ClassesVO> page(PageQueryDTO query);

    /** 查询全部班级（下拉选项） */
    List<Classes> listOptions();

    /** 按主键查询 */
    Classes getById(Integer cId);

    /** 新增班级 */
    Classes create(ClassesDTO dto);

    /** 修改班级 */
    Classes update(ClassesDTO dto);

    /** 删除班级（班级下存在学生时不允许删除） */
    void delete(Integer cId);
}