<template>
  <div class="login-page">
    <section class="login-hero">
      <div>
        <div class="brand" style="padding: 0">
          <div class="brand-logo">S</div>
          <div>
            <div class="brand-name">SSM 学生管理系统</div>
            <div class="brand-sub">Spring Boot · MyBatis · MySQL · Docker</div>
          </div>
        </div>
        <h1 class="login-hero-title" style="margin-top: 40px">
          一站式管理<br />用户、班级、学生与员工
        </h1>
        <p class="login-hero-desc">
          后端基于 Spring Boot + MyBatis 分层架构，前端使用 Vue 3 + Vite 与
          @tactile/ui 原生 Web Components 组件库构建，全部服务通过 Docker Compose 一键启动。
        </p>
      </div>

      <div class="login-features">
        <div v-for="f in features" :key="f.label" class="login-feature">
          <span class="stat-icon" v-html="f.icon"></span>
          <span>{{ f.label }}</span>
        </div>
      </div>
    </section>

    <section class="login-panel">
      <div class="login-card" @keydown.enter="submit">
        <div>
          <h2 class="login-title">欢迎回来</h2>
          <p class="login-sub" style="margin-top: 6px">请使用系统账号登录后台管理端</p>
        </div>

        <div class="login-fields">
          <t-input
            :value="form.username"
            label="用户名"
            placeholder="请输入用户名"
            clearable
            @t-input="form.username = $event.detail.value"
            @t-change="form.username = $event.detail.value"
          ></t-input>

          <t-input
            :value="form.password"
            type="password"
            label="密码"
            placeholder="请输入密码"
            clearable
            @t-input="form.password = $event.detail.value"
            @t-change="form.password = $event.detail.value"
          ></t-input>
        </div>

        <t-alert
          v-if="error"
          tone="danger"
          heading="登录失败"
          :description="error"
        ></t-alert>

        <t-button
          variant="primary"
          size="lg"
          block
          :loading="loading"
          loading-label="登录中…"
          @click="submit"
        >
          登录
        </t-button>

        <div class="login-tip">
          演示账号：<span class="mono">admin</span> / <span class="mono">admin123</span>
          （来自数据库初始化脚本，登录后可管理用户、班级、学生、部门与员工数据）
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userApi } from '../api'
import { setUser } from '../utils/auth'
import { icons } from '../utils/icons'
import { toastError, toastSuccess } from '../utils/toast'

const route = useRoute()
const router = useRouter()

const form = reactive({
  username: 'admin',
  password: 'admin123',
})

const loading = ref(false)
const error = ref('')

const features = [
  { label: '用户账号管理', icon: icons.users },
  { label: '班级与学生档案', icon: icons.students },
  { label: '部门与员工薪资', icon: icons.emps },
  { label: '数据看板统计', icon: icons.dashboard },
]

async function submit() {
  if (loading.value) return
  error.value = ''
  if (!form.username.trim() || !form.password) {
    error.value = '请输入用户名和密码'
    return
  }
  loading.value = true
  try {
    const res = await userApi.login({
      username: form.username.trim(),
      password: form.password,
    })
    setUser(res.data)
    toastSuccess('登录成功', `欢迎回来，${res.data.username}`)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/dashboard'
    router.replace(redirect || '/dashboard')
  } catch (e) {
    error.value = e.message
    toastError('登录失败', e.message)
  } finally {
    loading.value = false
  }
}
</script>