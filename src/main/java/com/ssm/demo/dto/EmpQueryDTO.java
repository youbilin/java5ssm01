package com.ssm.demo.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

import javax.validation.constraints.Min;
import java.io.Serializable;

/**
 * 员工分页查询参数：额外支持按部门筛选。
 */
@Data
@EqualsAndHashCode(callSuper = true)
public class EmpQueryDTO extends PageQueryDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 部门编号（可选） */
    @Min(value = 1, message = "部门编号最小为 1")
    private Integer deptId;
}