package com.ssm.demo.common.exception;

/**
 * 业务异常：用于表达可预期的业务错误（如用户名已存在、用户不存在等），
 * 由 {@link GlobalExceptionHandler} 统一转换为 {@code Result.fail(msg)} 返回。
 */
public class BusinessException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    /** 默认使用失败状态码 0，与原 Result 约定一致 */
    private final int code;

    public BusinessException(String message) {
        this(0, message);
    }

    public BusinessException(int code, String message) {
        super(message);
        this.code = code;
    }

    public int getCode() {
        return code;
    }
}