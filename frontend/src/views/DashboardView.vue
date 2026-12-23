<template>
  <div class="page-stack">
    <t-alert
      v-if="error"
      tone="danger"
      heading="数据加载失败"
      :description="error"
    ></t-alert>

    <div v-if="error" class="toolbar">
      <span class="muted">请确认后端服务与 MySQL 容器已启动后重试。</span>
      <t-button variant="secondary" @click="load">重新加载</t-button>
    </div>

    <template v-else-if="loading">
      <div class="stat-grid">
        <div v-for="n in 6" :key="n" class="stat-card">
          <t-skeleton variant="text" width="45%"></t-skeleton>
          <t-skeleton variant="rect" width="60%" height="28px"></t-skeleton>
          <t-skeleton variant="text" width="75%"></t-skeleton>
        </div>
      </div>
      <div class="dash-grid">
        <div v-for="n in 4" :key="n" class="panel">
          <t-skeleton variant="text" width="35%" style="margin-bottom: 14px"></t-skeleton>
          <t-skeleton variant="text" :lines="4"></t-skeleton>
        </div>
      </div>
    </template>

    <template v-else-if="stats">
      <!-- KPI 指标卡 -->
      <div class="stat-grid">
        <div v-for="card in kpiCards" :key="card.label" class="stat-card">
          <div class="stat-top">
            <span>{{ card.label }}</span>
            <span class="stat-icon" v-html="card.icon"></span>
          </div>
          <div class="stat-value" :class="{ mono: card.mono, 'stat-value-money': card.money }">{{ card.value }}</div>
          <div class="stat-hint">{{ card.hint }}</div>
        </div>
      </div>

      <div class="dash-grid">
        <!-- 部门人员分布 -->
        <section class="panel">
          <div class="panel-head">
            <h3 class="panel-title">部门人员分布</h3>
            <span class="panel-sub">按部门统计员工人数</span>
          </div>
          <div v-if="deptStats.length" class="bar-list">
            <div v-for="(d, i) in deptStats" :key="d.deptId" class="bar-row">
              <div class="bar-meta">
                <span class="bar-name">{{ d.deptName || '未命名部门' }}</span>
                <span class="bar-val">{{ d.empCount }} 人</span>
              </div>
              <div class="bar-track">
                <div
                  class="bar-fill"
                  :class="toneByIndex(i)"
                  :style="{ width: percent(d.empCount, maxDeptEmp) }"
                ></div>
              </div>
            </div>
          </div>
          <t-empty v-else heading="暂无部门数据" size="sm"></t-empty>
        </section>

        <!-- 部门平均薪资 -->
        <section class="panel">
          <div class="panel-head">
            <h3 class="panel-title">部门平均薪资</h3>
            <span class="panel-sub">单位：元 / 月</span>
          </div>
          <div v-if="deptStats.length" class="bar-list">
            <div v-for="(d, i) in deptStats" :key="d.deptId" class="bar-row">
              <div class="bar-meta">
                <span class="bar-name">{{ d.deptName || '未命名部门' }}</span>
                <span class="bar-val mono">¥ {{ formatMoney(d.avgSalary) }}</span>
              </div>
              <div class="bar-track">
                <div
                  class="bar-fill tone-success"
                  :style="{ width: percent(d.avgSalary, maxDeptAvgSalary) }"
                ></div>
              </div>
            </div>
          </div>
          <t-empty v-else heading="暂无薪资数据" size="sm"></t-empty>
        </section>

        <!-- 班级学生人数 -->
        <section class="panel">
          <div class="panel-head">
            <h3 class="panel-title">班级学生人数</h3>
            <span class="panel-sub">按班级统计学生分布</span>
          </div>
          <div v-if="classStats.length" class="bar-list">
            <div v-for="(c, i) in classStats" :key="c.cId" class="bar-row">
              <div class="bar-meta">
                <span class="bar-name">{{ c.className }} <span class="muted">· {{ c.classCode }}</span></span>
                <span class="bar-val">{{ c.studentCount }} 人</span>
              </div>
              <div class="bar-track">
                <div
                  class="bar-fill tone-warning"
                  :style="{ width: percent(c.studentCount, maxClassStudents) }"
                ></div>
              </div>
            </div>
          </div>
          <t-empty v-else heading="暂无班级数据" size="sm"></t-empty>
        </section>

        <!-- 学生性别分布 -->
        <section class="panel">
          <div class="panel-head">
            <h3 class="panel-title">学生性别分布</h3>
            <span class="panel-sub">student.sex</span>
          </div>
          <div class="gender-summary">
            <span class="gender-total">{{ totalStudents }}</span>
            <span class="muted">名学生</span>
          </div>
          <div class="gender-split" style="margin: 14px 0">
            <div
              class="gender-split-part gender-male"
              :style="{ width: genderRatio(maleStudents) }"
            ></div>
            <div
              class="gender-split-part gender-female"
              :style="{ width: genderRatio(femaleStudents) }"
            ></div>
          </div>
          <div class="gender-legend">
            <span>
              <span class="legend-dot gender-male"></span>
              男生 {{ maleStudents }} 人（{{ genderRatio(maleStudents) }}）
            </span>
            <span>
              <span class="legend-dot gender-female"></span>
              女生 {{ femaleStudents }} 人（{{ genderRatio(femaleStudents) }}）
            </span>
          </div>

          <t-separator style="margin: 16px 0"></t-separator>

          <div class="bar-list">
            <div class="bar-row">
              <div class="bar-meta">
                <span class="bar-name">员工平均薪资</span>
                <span class="bar-val mono">¥ {{ formatMoney(stats.avgSalary) }}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width: 100%"></div>
              </div>
            </div>
            <div class="bar-row">
              <div class="bar-meta">
                <span class="bar-name">员工薪资总额</span>
                <span class="bar-val mono">¥ {{ formatMoney(stats.totalSalary) }}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill tone-success" style="width: 100%"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { dashboardApi } from '../api'
import { icons } from '../utils/icons'
import { toastError } from '../utils/toast'

const loading = ref(true)
const error = ref('')
const stats = ref(null)

const deptStats = computed(() => (stats.value && stats.value.deptStats) || [])
const classStats = computed(() => (stats.value && stats.value.classStats) || [])
const maleStudents = computed(() => Number((stats.value && stats.value.studentGender && stats.value.studentGender.male) || 0))
const femaleStudents = computed(() => Number((stats.value && stats.value.studentGender && stats.value.studentGender.female) || 0))
const totalStudents = computed(() => maleStudents.value + femaleStudents.value)

const maxDeptEmp = computed(() => Math.max(1, ...deptStats.value.map((d) => Number(d.empCount) || 0)))
const maxDeptAvgSalary = computed(() => Math.max(1, ...deptStats.value.map((d) => Number(d.avgSalary) || 0)))
const maxClassStudents = computed(() => Math.max(1, ...classStats.value.map((c) => Number(c.studentCount) || 0)))

const kpiCards = computed(() => {
  const s = stats.value || {}
  return [
    { label: '系统用户', value: s.userCount ?? 0, hint: '用户账号总数', icon: icons.users },
    { label: '班级数量', value: s.classCount ?? 0, hint: '已录入班级数', icon: icons.classes },
    { label: '学生人数', value: s.studentCount ?? 0, hint: `男 ${maleStudents.value} · 女 ${femaleStudents.value}`, icon: icons.students },
    { label: '部门数量', value: s.deptCount ?? 0, hint: '组织部门总数', icon: icons.depts },
    { label: '员工人数', value: s.empCount ?? 0, hint: '在职员工总数', icon: icons.emps },
    {
      label: '薪资总额（元）',
      value: formatMoney(s.totalSalary),
      hint: `平均薪资 ¥ ${formatMoney(s.avgSalary)}`,
      icon: icons.money,
      mono: true,
      money: true,
    },
  ]
})

function formatMoney(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return '0.00'
  return num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function percent(value, max) {
  const v = Number(value) || 0
  const m = Number(max) || 0
  if (v <= 0 || m <= 0) return '0%'
  const pct = (v / m) * 100
  return `${Math.max(4, Math.min(100, pct))}%`
}

function genderRatio(count) {
  if (!totalStudents.value) return '0%'
  const pct = (count / totalStudents.value) * 100
  return `${Math.round(pct)}%`
}

function toneByIndex(index) {
  return ['', 'tone-success', 'tone-warning', 'tone-danger'][index % 4]
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    const res = await dashboardApi.stats()
    stats.value = res.data
  } catch (e) {
    error.value = e.message
    toastError('加载看板数据失败', e.message)
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>