package com.ssm.demo.vo;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.io.Serializable;

/**
 * 学生视图对象：附带所属班级名称。
 */
@Data
public class StudentVO implements Serializable {

    private static final long serialVersionUID = 1L;

    private String stuId;
    private String stuName;
    private Integer age;
    private String tel;
    private String sex;
    private String address;
    @JsonProperty("cId")
    private Integer cId;

    /** 所属班级名称（关联 classes 表） */
    private String className;
}