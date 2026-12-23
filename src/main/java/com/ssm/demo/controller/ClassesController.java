package com.ssm.demo.controller;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.Result;
import com.ssm.demo.domain.Classes;
import com.ssm.demo.dto.ClassesDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.service.ClassesService;
import com.ssm.demo.vo.ClassesVO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import javax.validation.Valid;
import java.util.List;

/**
 * 班级管理控制器。
 */
@RestController
@RequestMapping("classes")
public class ClassesController {

    private static final Logger log = LoggerFactory.getLogger(ClassesController.class);

    @Resource
    private ClassesService classesService;

    /**
     * 分页 + 关键字查询班级列表。
     * GET /classes/list?pageNum=1&pageSize=10&keyword=java
     */
    @GetMapping("list")
    public Result<List<ClassesVO>> list(@Valid PageQueryDTO query) {
        PageResult<ClassesVO> pageResult = classesService.page(query);
        return Result.page(pageResult.getTotal(), pageResult.getList());
    }

    /**
     * 班级下拉选项。
     * GET /classes/options
     */
    @GetMapping("options")
    public Result<List<Classes>> options() {
        return Result.success("查询成功！", classesService.listOptions());
    }

    /**
     * 按编号查询班级。
     * GET /classes/{cId}
     */
    @GetMapping("{cId}")
    public Result<Classes> getById(@PathVariable("cId") Integer cId) {
        Classes classes = classesService.getById(cId);
        if (classes == null) {
            return Result.fail("查询失败！班级不存在");
        }
        return Result.success("查询成功！", classes);
    }

    /**
     * 新增班级。
     * POST /classes
     */
    @PostMapping
    public Result<Classes> create(@Valid @RequestBody ClassesDTO dto) {
        Classes classes = classesService.create(dto);
        log.info("新增班级成功，cId={}", classes.getCId());
        return Result.success("新增成功！", classes);
    }

    /**
     * 修改班级。
     * PUT /classes
     */
    @PutMapping
    public Result<Classes> update(@Valid @RequestBody ClassesDTO dto) {
        Classes classes = classesService.update(dto);
        log.info("修改班级成功，cId={}", classes.getCId());
        return Result.success("修改成功！", classes);
    }

    /**
     * 删除班级。
     * DELETE /classes/{cId}
     */
    @DeleteMapping("{cId}")
    public Result<Void> delete(@PathVariable("cId") Integer cId) {
        classesService.delete(cId);
        log.info("删除班级成功，cId={}", cId);
        return Result.success("删除成功！", null);
    }
}