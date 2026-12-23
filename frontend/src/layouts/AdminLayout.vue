<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-logo">S</div>
        <div>
          <div class="brand-name">SSM 管理系统</div>
          <div class="brand-sub">Spring Boot · MyBatis</div>
        </div>
      </div>

      <nav class="nav">
        <div class="nav-label">导航菜单</div>
        <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="nav-item">
          <span class="nav-icon" v-html="item.icon"></span>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sidebar-foot">
        <span><strong>tactile-ui</strong> 组件库驱动</span>
        <span>Vue 3 + Vite + Spring Boot</span>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div>
          <h1 class="page-title">{{ pageTitle }}</h1>
          <div class="page-sub">{{ pageSubtitle }}</div>
        </div>

        <div class="topbar-actions">
          <div class="accent-group" title="强调色">
            <t-button
              v-for="opt in accentOptions"
              :key="opt.value"
              size="sm"
              :variant="accent === opt.value ? 'primary' : 'ghost'"
              @click="setAccent(opt.value)"
            >
              {{ opt.label }}
            </t-button>
          </div>

          <div class="theme-switch">
            <span>{{ isDark ? '暗色' : '亮色' }}</span>
            <t-switch :checked="isDark" @t-change="onThemeChange"></t-switch>
          </div>

          <div class="user-chip">
            <t-avatar :name="userName" size="sm"></t-avatar>
            <span>{{ userName }}</span>
            <t-button size="sm" variant="ghost" @click="logout">退出</t-button>
          </div>
        </div>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { clearUser, getUser } from '../utils/auth'
import { icons } from '../utils/icons'
import { toastSuccess } from '../utils/toast'

const route = useRoute()
const router = useRouter()

const user = ref(getUser() || {})
const userName = computed(() => user.value.username || '管理员')
const pageTitle = computed(() => (route.meta && route.meta.title) || 'SSM 学生管理系统')
const pageSubtitle = computed(() => (route.meta && route.meta.subtitle) || '')

const navItems = [
  { to: '/dashboard', label: '数据看板', icon: icons.dashboard },
  { to: '/users', label: '用户管理', icon: icons.users },
  { to: '/classes', label: '班级管理', icon: icons.classes },
  { to: '/students', label: '学生管理', icon: icons.students },
  { to: '/depts', label: '部门管理', icon: icons.depts },
  { to: '/emps', label: '员工管理', icon: icons.emps },
]

const accentOptions = [
  { value: 'ink', label: '墨' },
  { value: 'blue', label: '蓝' },
  { value: 'sage', label: '青' },
]

const root = document.documentElement
const isDark = ref(root.getAttribute('data-t-theme') === 'dark')
const accent = ref(root.getAttribute('data-t-accent') || 'ink')

function setTheme(dark) {
  isDark.value = dark
  const theme = dark ? 'dark' : 'light'
  root.setAttribute('data-t-theme', theme)
  localStorage.setItem('ssm_theme', theme)
}

function onThemeChange(event) {
  setTheme(Boolean(event.detail.checked))
}

function setAccent(value) {
  accent.value = value
  root.setAttribute('data-t-accent', value)
  localStorage.setItem('ssm_accent', value)
}

function logout() {
  clearUser()
  router.replace('/login')
  toastSuccess('已退出登录')
}
</script>