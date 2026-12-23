package com.ssm.demo.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

import javax.validation.constraints.Min;
import java.io.Serializable;

/**
 * 学生分页查询参数：额外支持按班级筛选。
 */
@Data
@EqualsAndHashCode(callSuper = true)
public class StudentQueryDTO extends PageQueryDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 班级编号（可选） */
    @Min(value = 1, message = "班级编号最小为 1")
    private Integer cId;
}