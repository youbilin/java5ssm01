package com.ssm.demo.controller;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.Result;
import com.ssm.demo.dto.StudentDTO;
import com.ssm.demo.dto.StudentQueryDTO;
import com.ssm.demo.service.StudentService;
import com.ssm.demo.vo.StudentVO;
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
 * 学生管理控制器。
 */
@RestController
@RequestMapping("student")
public class StudentController {

    private static final Logger log = LoggerFactory.getLogger(StudentController.class);

    @Resource
    private StudentService studentService;

    /**
     * 分页 + 关键字 + 班级筛选查询学生列表。
     * GET /student/list?pageNum=1&pageSize=10&keyword=李&cId=1
     */
    @GetMapping("list")
    public Result<List<StudentVO>> list(@Valid StudentQueryDTO query) {
        PageResult<StudentVO> pageResult = studentService.page(query);
        return Result.page(pageResult.getTotal(), pageResult.getList());
    }

    /**
     * 按学号查询学生。
     * GET /student/{stuId}
     */
    @GetMapping("{stuId}")
    public Result<StudentVO> getById(@PathVariable("stuId") String stuId) {
        StudentVO student = studentService.getById(stuId);
        if (student == null) {
            return Result.fail("查询失败！学生不存在");
        }
        return Result.success("查询成功！", student);
    }

    /**
     * 新增学生。
     * POST /student
     */
    @PostMapping
    public Result<StudentVO> create(@Valid @RequestBody StudentDTO dto) {
        StudentVO student = studentService.create(dto);
        log.info("新增学生成功，stuId={}", student.getStuId());
        return Result.success("新增成功！", student);
    }

    /**
     * 修改学生。
     * PUT /student
     */
    @PutMapping
    public Result<StudentVO> update(@Valid @RequestBody StudentDTO dto) {
        StudentVO student = studentService.update(dto);
        log.info("修改学生成功，stuId={}", student.getStuId());
        return Result.success("修改成功！", student);
    }

    /**
     * 删除学生。
     * DELETE /student/{stuId}
     */
    @DeleteMapping("{stuId}")
    public Result<Void> delete(@PathVariable("stuId") String stuId) {
        studentService.delete(stuId);
        log.info("删除学生成功，stuId={}", stuId);
        return Result.success("删除成功！", null);
    }
}