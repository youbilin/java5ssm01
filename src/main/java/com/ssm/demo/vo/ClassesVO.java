package com.ssm.demo.vo;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.io.Serializable;

/**
 * 班级视图对象：在班级信息基础上附带学生人数。
 */
@Data
public class ClassesVO implements Serializable {

    private static final long serialVersionUID = 1L;

    @JsonProperty("cId")
    private Integer cId;
    private String className;
    private String classCode;
    private String location;

    /** 该班级下的学生人数 */
    private Integer studentCount;
}