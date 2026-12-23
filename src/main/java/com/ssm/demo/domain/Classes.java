package com.ssm.demo.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 班级实体，对应数据库表 classes。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Classes implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 班级编号（主键，自增） */
    @JsonProperty("cId")
    private Integer cId;

    /** 班级名称 */
    private String className;

    /** 班级代码 */
    private String classCode;

    /** 上课地点 */
    private String location;
}