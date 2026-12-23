package com.ssm.demo.controller;

import com.ssm.demo.common.Result;
import com.ssm.demo.service.DashboardService;
import com.ssm.demo.vo.DashboardVO;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;

/**
 * 数据看板控制器。
 */
@RestController
@RequestMapping("dashboard")
public class DashboardController {

    @Resource
    private DashboardService dashboardService;

    /**
     * 看板汇总统计。
     * GET /dashboard/stats
     */
    @GetMapping("stats")
    public Result<DashboardVO> stats() {
        return Result.success("查询成功！", dashboardService.stats());
    }
}