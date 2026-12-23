package com.ssm.demo.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 学生实体，对应数据库表 student。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 学号（主键） */
    private String stuId;

    /** 姓名 */
    private String stuName;

    /** 年龄 */
    private Integer age;

    /** 联系电话 */
    private String tel;

    /** 性别：男 / 女 */
    private String sex;

    /** 家庭住址 */
    private String address;

    /** 所属班级编号（外键 -> classes.cId） */
    @JsonProperty("cId")
    private Integer cId;
}