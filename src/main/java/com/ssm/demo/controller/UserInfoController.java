package com.ssm.demo.controller;

import com.ssm.demo.common.PageResult;
import com.ssm.demo.common.Result;
import com.ssm.demo.domain.UserInfo;
import com.ssm.demo.dto.LoginDTO;
import com.ssm.demo.dto.RegisterDTO;
import com.ssm.demo.dto.PageQueryDTO;
import com.ssm.demo.dto.UserUpdateDTO;
import com.ssm.demo.service.UserInfoService;
import com.ssm.demo.vo.UserInfoVO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import javax.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 用户控制器。
 * <p>
 * 兼容原项目的 GET 接口（/user/query、/user/login、/user/register），
 * 同时补充 RESTful 风格的 JSON 接口（分页列表、新增、修改、删除、JSON 登录/注册）。
 * 所有响应均为统一的 {@link Result} 结构，且不再返回密码字段。
 */
@RestController
@RequestMapping("user")
public class UserInfoController {

    private static final Logger log = LoggerFactory.getLogger(UserInfoController.class);

    @Resource
    private UserInfoService userInfoService;

    // ==================== 查询 ====================

    /**
     * 查询用户对象（兼容旧接口）。
     * GET /user/query?userId=1
     */
    @GetMapping("query")
    public Result<UserInfoVO> queryUserInfo(@RequestParam("userId") Integer userId) {
        UserInfo userInfo = userInfoService.getById(userId);
        if (userInfo == null) {
            return Result.fail("查询失败！用户不存在");
        }
        return Result.success("查询成功！", UserInfoVO.from(userInfo));
    }

    /**
     * 按编号查询用户（RESTful 风格）。
     * GET /user/{userId}
     */
    @GetMapping("{userId}")
    public Result<UserInfoVO> getUserById(@PathVariable("userId") Integer userId) {
        UserInfo userInfo = userInfoService.getById(userId);
        if (userInfo == null) {
            return Result.fail("查询失败！用户不存在");
        }
        return Result.success("查询成功！", UserInfoVO.from(userInfo));
    }

    /**
     * 分页 + 关键字查询用户列表。
     * GET /user/list?pageNum=1&pageSize=10&keyword=admin
     */
    @GetMapping("list")
    public Result<List<UserInfoVO>> list(@Valid PageQueryDTO query) {
        PageResult<UserInfo> pageResult = userInfoService.page(query);
        List<UserInfoVO> voList = pageResult.getList().stream()
                .map(UserInfoVO::from)
                .collect(Collectors.toList());
        return Result.page(pageResult.getTotal(), voList);
    }

    // ==================== 登录 / 注册 ====================

    /**
     * 登录（兼容旧接口，查询参数）。
     * GET /user/login?username=admin&password=admin123
     */
    @GetMapping("login")
    public Result<UserInfoVO> login(@Valid LoginDTO loginDTO) {
        return doLogin(loginDTO);
    }

    /**
     * 登录（JSON 请求体）。
     * POST /user/login  {"username":"admin","password":"admin123"}
     */
    @PostMapping(value = "login", consumes = MediaType.APPLICATION_JSON_VALUE)
    public Result<UserInfoVO> loginByJson(@Valid @RequestBody LoginDTO loginDTO) {
        return doLogin(loginDTO);
    }

    /**
     * 注册（兼容旧接口，查询参数）。
     * GET /user/register?username=tom&password=123456&remark=备注
     */
    @GetMapping("register")
    public Result<UserInfoVO> register(@Valid RegisterDTO registerDTO) {
        return doRegister(registerDTO);
    }

    /**
     * 注册（JSON 请求体）。
     * POST /user/register  {"username":"tom","password":"123456","remark":"备注"}
     */
    @PostMapping(value = "register", consumes = MediaType.APPLICATION_JSON_VALUE)
    public Result<UserInfoVO> registerByJson(@Valid @RequestBody RegisterDTO registerDTO) {
        return doRegister(registerDTO);
    }

    // ==================== 新增 / 修改 / 删除（RESTful） ====================

    /**
     * 新增用户（JSON 请求体，相当于注册）。
     * POST /user
     */
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public Result<UserInfoVO> create(@Valid @RequestBody RegisterDTO registerDTO) {
        return doRegister(registerDTO);
    }

    /**
     * 修改用户（JSON 请求体，只修改传入的非空字段）。
     * PUT /user  {"userid":1,"remark":"新备注"}
     */
    @PutMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public Result<UserInfoVO> update(@Valid @RequestBody UserUpdateDTO updateDTO) {
        UserInfo userInfo = userInfoService.update(updateDTO);
        log.info("修改用户成功，userId={}", userInfo.getUserid());
        return Result.success("修改成功！", UserInfoVO.from(userInfo));
    }

    /**
     * 删除用户。
     * DELETE /user/{userId}
     */
    @DeleteMapping("{userId}")
    public Result<Void> delete(@PathVariable("userId") Integer userId) {
        userInfoService.delete(userId);
        log.info("删除用户成功，userId={}", userId);
        return Result.success("删除成功！", null);
    }

    // ==================== 私有方法 ====================

    private Result<UserInfoVO> doLogin(LoginDTO loginDTO) {
        UserInfo userInfo = userInfoService.login(loginDTO);
        if (userInfo == null) {
            log.warn("登录失败，username={}", loginDTO.getUsername());
            return Result.fail("登录失败！用户名或密码错误");
        }
        log.info("登录成功，userId={}", userInfo.getUserid());
        return Result.success("登录成功！", UserInfoVO.from(userInfo));
    }

    private Result<UserInfoVO> doRegister(RegisterDTO registerDTO) {
        UserInfo userInfo = userInfoService.create(registerDTO);
        log.info("注册成功，userId={}", userInfo.getUserid());
        return Result.success("注册成功！", UserInfoVO.from(userInfo));
    }
}