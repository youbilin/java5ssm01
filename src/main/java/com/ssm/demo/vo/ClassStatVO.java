package com.ssm.demo.vo;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.io.Serializable;

/**
 * 班级维度统计：学生人数。
 */
@Data
public class ClassStatVO implements Serializable {

    private static final long serialVersionUID = 1L;

    @JsonProperty("cId")
    private Integer cId;
    private String className;
    private String classCode;

    /** 班级学生人数 */
    private Long studentCount;
}