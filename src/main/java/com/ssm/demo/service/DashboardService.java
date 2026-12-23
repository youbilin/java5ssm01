package com.ssm.demo.service;

import com.ssm.demo.vo.DashboardVO;

/**
 * 数据看板业务接口。
 */
public interface DashboardService {

    /** 汇总统计：各表数量、薪资与分布数据 */
    DashboardVO stats();
}