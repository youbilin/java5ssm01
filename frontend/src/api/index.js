import { get, post, put, del } from './http'

/** 用户管理接口 */
export const userApi = {
  list: (params) => get('/user/list', params),
  getById: (userId) => get(`/user/${userId}`),
  login: (data) => post('/user/login', data),
  create: (data) => post('/user/register', data),
  update: (data) => put('/user', data),
  remove: (userId) => del(`/user/${userId}`),
}

/** 班级管理接口 */
export const classesApi = {
  list: (params) => get('/classes/list', params),
  options: () => get('/classes/options'),
  create: (data) => post('/classes', data),
  update: (data) => put('/classes', data),
  remove: (cId) => del(`/classes/${cId}`),
}

/** 学生管理接口 */
export const studentApi = {
  list: (params) => get('/student/list', params),
  create: (data) => post('/student', data),
  update: (data) => put('/student', data),
  remove: (stuId) => del(`/student/${encodeURIComponent(stuId)}`),
}

/** 部门管理接口 */
export const deptApi = {
  list: (params) => get('/dept/list', params),
  options: () => get('/dept/options'),
  create: (data) => post('/dept', data),
  update: (data) => put('/dept', data),
  remove: (deptId) => del(`/dept/${deptId}`),
}

/** 员工管理接口 */
export const empApi = {
  list: (params) => get('/emp/list', params),
  create: (data) => post('/emp', data),
  update: (data) => put('/emp', data),
  remove: (empId) => del(`/emp/${empId}`),
}

/** 数据看板接口 */
export const dashboardApi = {
  stats: () => get('/dashboard/stats'),
}