import { createRouter, createWebHashHistory } from 'vue-router'
import { getUser } from '../utils/auth'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('../layouts/AdminLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { title: '数据看板', subtitle: '系统数据总览与分布统计' },
      },
      {
        path: 'users',
        name: 'users',
        component: () => import('../views/UsersView.vue'),
        meta: { title: '用户管理', subtitle: '系统账号的查询、新增、编辑与删除' },
      },
      {
        path: 'classes',
        name: 'classes',
        component: () => import('../views/ClassesView.vue'),
        meta: { title: '班级管理', subtitle: '班级信息维护与人数统计' },
      },
      {
        path: 'students',
        name: 'students',
        component: () => import('../views/StudentsView.vue'),
        meta: { title: '学生管理', subtitle: '学生档案维护与班级筛选' },
      },
      {
        path: 'depts',
        name: 'depts',
        component: () => import('../views/DeptsView.vue'),
        meta: { title: '部门管理', subtitle: '部门信息维护与人数统计' },
      },
      {
        path: 'emps',
        name: 'emps',
        component: () => import('../views/EmpsView.vue'),
        meta: { title: '员工管理', subtitle: '员工档案、薪资与部门管理' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard',
  },
]

const router = createRouter({
  // 使用 hash 路由：静态资源部署在 Spring Boot 中无需额外的 history 回退配置，
  // 也不会与后端 /classes、/student 等接口路径冲突
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to) => {
  const loggedIn = Boolean(getUser())
  if (to.path !== '/login' && !loggedIn) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.path === '/login' && loggedIn) {
    return { path: '/dashboard' }
  }
  return true
})

router.afterEach((to) => {
  const base = 'SSM 学生管理系统'
  document.title = to.meta && to.meta.title ? `${to.meta.title} · ${base}` : base
})

export default router