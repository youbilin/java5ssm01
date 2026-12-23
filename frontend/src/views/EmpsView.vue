<template>
  <div class="page-stack">
    <section class="panel">
      <div class="toolbar" style="margin-bottom: 14px">
        <div class="toolbar-left">
          <div class="search-box">
            <t-input
              :value="keyword"
              placeholder="按姓名 / 地址搜索"
              clearable
              @t-input="keyword = $event.detail.value"
              @t-change="keyword = $event.detail.value"
              @keydown.enter="search"
            ></t-input>
          </div>
          <div class="filter-box">
            <t-select
              :value="filterDeptId"
              placeholder="全部部门"
              @t-change="onFilterDeptChange"
            >
              <t-option v-for="d in deptOptions" :key="d.deptId" :value="String(d.deptId)">
                {{ d.deptName }}
              </t-option>
            </t-select>
          </div>
          <t-button variant="secondary" @click="search">搜索</t-button>
          <t-button variant="ghost" @click="resetSearch">重置</t-button>
        </div>
        <div class="toolbar-right">
          <t-button variant="ghost" @click="load">刷新</t-button>
          <t-button variant="primary" @click="openCreate">新增员工</t-button>
        </div>
      </div>

      <div v-if="loading" class="loading-row">
        <t-spinner label="加载中…"></t-spinner>
      </div>
      <t-table
        v-else
        :columns="columns"
        :data="rows"
        row-key="empId"
        empty-label="暂无员工数据"
      ></t-table>

      <div class="page-footer">
        <t-pagination
          :total="total"
          :page-size="pageSize"
          :page="pageNum"
          prev-label="上一页"
          next-label="下一页"
          label="分页"
          @t-change="onPageChange"
        ></t-pagination>
      </div>
    </section>

    <t-dialog
      :open="dialogOpen"
      size="lg"
      :heading="editing ? '编辑员工' : '新增员工'"
      :description="editing ? `正在编辑员工编号 ${form.empId}` : '填写员工基本信息、薪资与所属部门'"
      @t-close="closeDialog"
    >
      <div class="form-grid">
        <t-input
          :value="form.empName"
          label="姓名"
          placeholder="请输入员工姓名"
          clearable
          @t-input="form.empName = $event.detail.value"
        ></t-input>
        <t-select
          :value="form.deptId"
          label="所属部门"
          placeholder="请选择部门"
          @t-change="form.deptId = $event.detail.value"
        >
          <t-option v-for="d in deptOptions" :key="d.deptId" :value="String(d.deptId)">
            {{ d.deptName }}
          </t-option>
        </t-select>

        <t-radio-group
          :value="form.empSex"
          label="性别"
          orientation="horizontal"
          @t-change="form.empSex = $event.detail.value"
        >
          <t-radio value="1">男</t-radio>
          <t-radio value="0">女</t-radio>
        </t-radio-group>

        <t-number-input
          :value="form.empAge"
          :min="16"
          :max="100"
          label="年龄"
          @t-change="form.empAge = $event.detail.value"
          @t-input="form.empAge = $event.detail.value"
        ></t-number-input>

        <t-number-input
          :value="form.empSalary"
          :min="0"
          :step="100"
          :precision="2"
          label="月薪"
          unit="元"
          @t-change="form.empSalary = $event.detail.value"
          @t-input="form.empSalary = $event.detail.value"
        ></t-number-input>

        <t-date-picker
          :value="form.empBirth"
          locale="zh-CN"
          today-label="今天"
          label="出生日期"
          placeholder="请选择日期"
          clearable
          @t-change="form.empBirth = $event.detail.value"
        ></t-date-picker>

        <t-input
          class="span-2"
          :value="form.empAddress"
          label="联系地址"
          placeholder="例如：武汉市洪山区"
          clearable
          @t-input="form.empAddress = $event.detail.value"
        ></t-input>
      </div>

      <t-alert
        v-if="formError"
        tone="danger"
        heading="保存失败"
        :description="formError"
        style="margin-top: 12px"
      ></t-alert>

      <t-button slot="footer" variant="secondary" :disabled="submitting" @click="closeDialog">取消</t-button>
      <t-button slot="footer" variant="primary" :loading="submitting" @click="submit">保存</t-button>
    </t-dialog>

    <ConfirmDialog
      v-model:open="confirmOpen"
      heading="删除员工"
      :description="deleteDescription"
      :loading="deleting"
      @confirm="doDelete"
    ></ConfirmDialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { html } from 'lit'
import { deptApi, empApi } from '../api'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { toastError, toastSuccess } from '../utils/toast'

const loading = ref(false)
const rows = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const keyword = ref('')
const filterDeptId = ref('')
const deptOptions = ref([])

const dialogOpen = ref(false)
const editingId = ref(null)
const submitting = ref(false)
const formError = ref('')
const form = reactive({
  empId: null,
  empName: '',
  empSex: '1',
  empAge: 22,
  empSalary: 5000,
  empBirth: '',
  empAddress: '',
  deptId: '',
})
const editing = computed(() => editingId.value !== null)

const confirmOpen = ref(false)
const deleting = ref(false)
const deleteTarget = ref(null)
const deleteDescription = computed(() =>
  deleteTarget.value
    ? `确定删除员工「${deleteTarget.value.empName}」（编号 ${deleteTarget.value.empId}）吗？删除后无法恢复。`
    : '删除后数据无法恢复，确定继续吗？',
)

function formatMoney(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return '0.00'
  return num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const columns = [
  { key: 'empId', label: '编号', width: '72px', mono: true },
  { key: 'empName', label: '姓名', width: '110px' },
  {
    key: 'empSex',
    label: '性别',
    width: '76px',
    render: (value) => html`<t-badge tone=${Number(value) === 1 ? 'accent' : 'warning'}>${Number(value) === 1 ? '男' : '女'}</t-badge>`,
  },
  { key: 'empAge', label: '年龄', width: '68px', align: 'right', mono: true },
  { key: 'deptName', label: '所属部门', width: '120px' },
  {
    key: 'empSalary',
    label: '月薪（元）',
    width: '130px',
    align: 'right',
    mono: true,
    render: (value) => formatMoney(value),
  },
  {
    key: 'empBirth',
    label: '出生日期',
    width: '120px',
    mono: true,
    render: (value) => (value ? String(value).slice(0, 10) : '—'),
  },
  { key: 'empAddress', label: '联系地址' },
  {
    key: 'actions',
    label: '操作',
    align: 'right',
    width: '170px',
    render: (_value, row) => html`
      <span style="display: inline-flex; align-items: center; gap: 4px">
        <t-button size="sm" variant="ghost" @click=${() => openEdit(row)}>编辑</t-button>
        <t-button size="sm" variant="danger" @click=${() => askDelete(row)}>删除</t-button>
      </span>
    `,
  },
]

async function loadDeptOptions() {
  try {
    const res = await deptApi.options()
    deptOptions.value = res.data || []
  } catch (e) {
    toastError('加载部门选项失败', e.message)
  }
}

async function load() {
  loading.value = true
  try {
    const res = await empApi.list({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      keyword: keyword.value.trim(),
      deptId: filterDeptId.value,
    })
    rows.value = res.data || []
    total.value = res.count || 0
  } catch (e) {
    toastError('加载员工列表失败', e.message)
  } finally {
    loading.value = false
  }
}

function search() {
  pageNum.value = 1
  load()
}

function resetSearch() {
  keyword.value = ''
  filterDeptId.value = ''
  pageNum.value = 1
  load()
}

function onFilterDeptChange(event) {
  filterDeptId.value = event.detail.value
  search()
}

function onPageChange(event) {
  pageNum.value = event.detail.page
  load()
}

function openCreate() {
  editingId.value = null
  form.empId = null
  form.empName = ''
  form.empSex = '1'
  form.empAge = 22
  form.empSalary = 5000
  form.empBirth = ''
  form.empAddress = ''
  form.deptId = ''
  formError.value = ''
  dialogOpen.value = true
}

function openEdit(row) {
  editingId.value = row.empId
  form.empId = row.empId
  form.empName = row.empName || ''
  form.empSex = String(row.empSex === 0 || row.empSex === '0' ? 0 : 1)
  form.empAge = Number(row.empAge) || 22
  form.empSalary = Number(row.empSalary) || 0
  form.empBirth = row.empBirth ? String(row.empBirth).slice(0, 10) : ''
  form.empAddress = row.empAddress || ''
  form.deptId = row.deptId === null || row.deptId === undefined ? '' : String(row.deptId)
  formError.value = ''
  dialogOpen.value = true
}

function closeDialog() {
  if (submitting.value) return
  dialogOpen.value = false
}

function validate() {
  const name = form.empName.trim()
  const age = Number(form.empAge)
  const salary = Number(form.empSalary)
  if (!name) return '员工姓名不能为空'
  if (name.length > 255) return '员工姓名长度不能超过 255 个字符'
  if (form.empSex !== '1' && form.empSex !== '0') return '请选择性别'
  if (!Number.isFinite(age) || !Number.isInteger(age) || age < 16 || age > 100) return '年龄需为 16-100 之间的整数'
  if (!Number.isFinite(salary) || salary < 0) return '工资不能为负数'
  if (Math.round(salary * 100) !== salary * 100) return '工资最多保留 2 位小数'
  if (salary >= 1e8) return '工资整数部分不能超过 8 位'
  if (form.empAddress.length > 255) return '员工地址长度不能超过 255 个字符'
  if (!form.deptId) return '请选择所属部门'
  return ''
}

async function submit() {
  if (submitting.value) return
  formError.value = validate()
  if (formError.value) return
  submitting.value = true
  try {
    const payload = {
      empName: form.empName.trim(),
      empSex: Number(form.empSex),
      empAge: Number(form.empAge),
      empSalary: Number(form.empSalary),
      empBirth: form.empBirth ? `${form.empBirth} 00:00:00` : null,
      empAddress: form.empAddress.trim() || null,
      deptId: Number(form.deptId),
    }
    if (editing.value) {
      await empApi.update({ empId: editingId.value, ...payload })
      toastSuccess('修改成功', `员工「${payload.empName}」已更新`)
    } else {
      await empApi.create(payload)
      toastSuccess('新增成功', `员工「${payload.empName}」已创建`)
    }
    dialogOpen.value = false
    load()
  } catch (e) {
    formError.value = e.message
    toastError('保存失败', e.message)
  } finally {
    submitting.value = false
  }
}

function askDelete(row) {
  deleteTarget.value = row
  confirmOpen.value = true
}

async function doDelete() {
  if (!deleteTarget.value || deleting.value) return
  deleting.value = true
  try {
    await empApi.remove(deleteTarget.value.empId)
    toastSuccess('删除成功', `员工「${deleteTarget.value.empName}」已删除`)
    confirmOpen.value = false
    if (rows.value.length === 1 && pageNum.value > 1) pageNum.value -= 1
    load()
  } catch (e) {
    toastError('删除失败', e.message)
  } finally {
    deleting.value = false
  }
}

onMounted(() => {
  loadDeptOptions()
  load()
})
</script>