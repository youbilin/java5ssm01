package com.ssm.demo.common;

import lombok.Data;

import java.io.Serializable;

/**
 * 统一响应结果。
 * <p>
 * 字段含义与原项目保持一致，方便前端（layui / vue / axios 等）平滑对接：
 * <ul>
 *     <li>code：1 成功，0 失败</li>
 *     <li>msg：提示信息</li>
 *     <li>count：分页查询时的总记录数</li>
 *     <li>data：业务数据</li>
 * </ul>
 *
 * @param <T> 业务数据类型
 */
@Data
public class Result<T> implements Serializable {

    private static final long serialVersionUID = 1L;

    /** 成功状态码 */
    public static final int SUCCESS = 1;
    /** 失败状态码 */
    public static final int FAIL = 0;

    private Integer code;
    private String msg;
    private Long count;
    private T data;

    public Result() {
    }

    public Result(Integer code, String msg) {
        this(code, msg, null);
    }

    public Result(Integer code, String msg, T data) {
        this.code = code;
        this.msg = msg;
        this.data = data;
    }

    public static <T> Result<T> success() {
        return new Result<>(SUCCESS, "操作成功！");
    }

    public static <T> Result<T> success(T data) {
        return new Result<>(SUCCESS, "操作成功！", data);
    }

    public static <T> Result<T> success(String msg, T data) {
        return new Result<>(SUCCESS, msg, data);
    }

    public static <T> Result<T> fail(String msg) {
        return new Result<>(FAIL, msg);
    }

    /**
     * 分页结果：data 为当前页数据，count 为总记录数。
     */
    public static <T> Result<T> page(long count, T data) {
        Result<T> result = new Result<>(SUCCESS, "查询成功！", data);
        result.setCount(count);
        return result;
    }
}