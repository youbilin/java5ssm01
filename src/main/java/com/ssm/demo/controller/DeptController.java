package com.ssm.demo.controller;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.Result;
import com.ssm.demo.domain.Dept;
import com.ssm.demo.dto.DeptDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.service.DeptService;
import com.ssm.demo.vo.DeptVO;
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
 * 部门管理控制器。
 */
@RestController
@RequestMapping("dept")
public class DeptController {

    private static final Logger log = LoggerFactory.getLogger(DeptController.class);

    @Resource
    private DeptService deptService;

    /**
     * 分页 + 关键字查询部门列表。
     * GET /dept/list?pageNum=1&pageSize=10&keyword=开发
     */
    @GetMapping("list")
    public Result<List<DeptVO>> list(@Valid PageQueryDTO query) {
        PageResult<DeptVO> pageResult = deptService.page(query);
        return Result.page(pageResult.getTotal(), pageResult.getList());
    }

    /**
     * 部门下拉选项。
     * GET /dept/options
     */
    @GetMapping("options")
    public Result<List<Dept>> options() {
        return Result.success("查询成功！", deptService.listOptions());
    }

    /**
     * 按编号查询部门。
     * GET /dept/{deptId}
     */
    @GetMapping("{deptId}")
    public Result<Dept> getById(@PathVariable("deptId") Integer deptId) {
        Dept dept = deptService.getById(deptId);
        if (dept == null) {
            return Result.fail("查询失败！部门不存在");
        }
        return Result.success("查询成功！", dept);
    }

    /**
     * 新增部门。
     * POST /dept
     */
    @PostMapping
    public Result<Dept> create(@Valid @RequestBody DeptDTO dto) {
        Dept dept = deptService.create(dto);
        log.info("新增部门成功，deptId={}", dept.getDeptId());
        return Result.success("新增成功！", dept);
    }

    /**
     * 修改部门。
     * PUT /dept
     */
    @PutMapping
    public Result<Dept> update(@Valid @RequestBody DeptDTO dto) {
        Dept dept = deptService.update(dto);
        log.info("修改部门成功，deptId={}", dept.getDeptId());
        return Result.success("修改成功！", dept);
    }

    /**
     * 删除部门。
     * DELETE /dept/{deptId}
     */
    @DeleteMapping("{deptId}")
    public Result<Void> delete(@PathVariable("deptId") Integer deptId) {
        deptService.delete(deptId);
        log.info("删除部门成功，deptId={}", deptId);
        return Result.success("删除成功！", null);
    }
}