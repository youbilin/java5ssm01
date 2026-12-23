package com.ssm.demo.vo;

import lombok.Data;

import java.io.Serializable;

/**
 * 学生性别分布统计。
 */
@Data
public class GenderStatVO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 男生人数 */
    private Long male;

    /** 女生人数 */
    private Long female;
}