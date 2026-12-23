package com.ssm.demo.controller;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.Result;
import com.ssm.demo.dto.EmpDTO;
import com.ssm.demo.dto.EmpQueryDTO;
import com.ssm.demo.service.EmpService;
import com.ssm.demo.vo.EmpVO;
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
 * 员工管理控制器。
 */
@RestController
@RequestMapping("emp")
public class EmpController {

    private static final Logger log = LoggerFactory.getLogger(EmpController.class);

    @Resource
    private EmpService empService;

    /**
     * 分页 + 关键字 + 部门筛选查询员工列表。
     * GET /emp/list?pageNum=1&pageSize=10&keyword=张&deptId=2
     */
    @GetMapping("list")
    public Result<List<EmpVO>> list(@Valid EmpQueryDTO query) {
        PageResult<EmpVO> pageResult = empService.page(query);
        return Result.page(pageResult.getTotal(), pageResult.getList());
    }

    /**
     * 按编号查询员工。
     * GET /emp/{empId}
     */
    @GetMapping("{empId}")
    public Result<EmpVO> getById(@PathVariable("empId") Integer empId) {
        EmpVO emp = empService.getById(empId);
        if (emp == null) {
            return Result.fail("查询失败！员工不存在");
        }
        return Result.success("查询成功！", emp);
    }

    /**
     * 新增员工。
     * POST /emp
     */
    @PostMapping
    public Result<EmpVO> create(@Valid @RequestBody EmpDTO dto) {
        EmpVO emp = empService.create(dto);
        log.info("新增员工成功，empId={}", emp.getEmpId());
        return Result.success("新增成功！", emp);
    }

    /**
     * 修改员工。
     * PUT /emp
     */
    @PutMapping
    public Result<EmpVO> update(@Valid @RequestBody EmpDTO dto) {
        EmpVO emp = empService.update(dto);
        log.info("修改员工成功，empId={}", emp.getEmpId());
        return Result.success("修改成功！", emp);
    }

    /**
     * 删除员工。
     * DELETE /emp/{empId}
     */
    @DeleteMapping("{empId}")
    public Result<Void> delete(@PathVariable("empId") Integer empId) {
        empService.delete(empId);
        log.info("删除员工成功，empId={}", empId);
        return Result.success("删除成功！", null);
    }
}