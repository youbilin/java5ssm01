<template>
  <div class="page-stack">
    <section class="panel">
      <div class="toolbar" style="margin-bottom: 14px">
        <div class="toolbar-left">
          <div class="search-box">
            <t-input
              :value="keyword"
              placeholder="按学号 / 姓名 / 电话 / 住址搜索"
              clearable
              @t-input="keyword = $event.detail.value"
              @t-change="keyword = $event.detail.value"
              @keydown.enter="search"
            ></t-input>
          </div>
          <div class="filter-box">
            <t-select
              :value="filterCId"
              placeholder="全部班级"
              @t-change="onFilterClassChange"
            >
              <t-option v-for="c in classOptions" :key="c.cId" :value="String(c.cId)">
                {{ c.className }}（{{ c.classCode }}）
              </t-option>
            </t-select>
          </div>
          <t-button variant="secondary" @click="search">搜索</t-button>
          <t-button variant="ghost" @click="resetSearch">重置</t-button>
        </div>
        <div class="toolbar-right">
          <t-button variant="ghost" @click="load">刷新</t-button>
          <t-button variant="primary" @click="openCreate">新增学生</t-button>
        </div>
      </div>

      <div v-if="loading" class="loading-row">
        <t-spinner label="加载中…"></t-spinner>
      </div>
      <t-table
        v-else
        :columns="columns"
        :data="rows"
        row-key="stuId"
        empty-label="暂无学生数据"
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
      :heading="editing ? '编辑学生' : '新增学生'"
      :description="editing ? `正在编辑学号 ${form.stuId}` : '填写学生基本信息并选择所属班级'"
      @t-close="closeDialog"
    >
      <div class="form-grid">
        <t-input
          :value="form.stuId"
          label="学号"
          placeholder="例如：s001"
          :readonly="editing"
          hint="学号为主键，创建后不可修改"
          clearable
          @t-input="form.stuId = $event.detail.value"
        ></t-input>
        <t-input
          :value="form.stuName"
          label="姓名"
          placeholder="请输入学生姓名"
          clearable
          @t-input="form.stuName = $event.detail.value"
        ></t-input>

        <t-radio-group
          :value="form.sex"
          label="性别"
          orientation="horizontal"
          @t-change="form.sex = $event.detail.value"
        >
          <t-radio value="男">男</t-radio>
          <t-radio value="女">女</t-radio>
        </t-radio-group>

        <t-number-input
          :value="form.age"
          :min="1"
          :max="150"
          label="年龄"
          @t-change="form.age = $event.detail.value"
          @t-input="form.age = $event.detail.value"
        ></t-number-input>

        <t-input
          :value="form.tel"
          label="联系电话"
          placeholder="11 位手机号"
          clearable
          @t-input="form.tel = $event.detail.value"
        ></t-input>

        <t-select
          :value="form.cId"
          label="所属班级"
          placeholder="请选择班级"
          @t-change="form.cId = $event.detail.value"
        >
          <t-option v-for="c in classOptions" :key="c.cId" :value="String(c.cId)">
            {{ c.className }}（{{ c.classCode }}）
          </t-option>
        </t-select>

        <t-input
          class="span-2"
          :value="form.address"
          label="家庭住址"
          placeholder="请输入家庭住址"
          clearable
          @t-input="form.address = $event.detail.value"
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
      heading="删除学生"
      :description="deleteDescription"
      :loading="deleting"
      @confirm="doDelete"
    ></ConfirmDialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { html } from 'lit'
import { classesApi, studentApi } from '../api'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { toastError, toastSuccess } from '../utils/toast'

const loading = ref(false)
const rows = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const keyword = ref('')
const filterCId = ref('')
const classOptions = ref([])

const dialogOpen = ref(false)
const editingId = ref(null)
const submitting = ref(false)
const formError = ref('')
const form = reactive({
  stuId: '',
  stuName: '',
  age: 18,
  tel: '',
  sex: '男',
  address: '',
  cId: '',
})
const editing = computed(() => editingId.value !== null)

const confirmOpen = ref(false)
const deleting = ref(false)
const deleteTarget = ref(null)
const deleteDescription = computed(() =>
  deleteTarget.value
    ? `确定删除学生「${deleteTarget.value.stuName}」（${deleteTarget.value.stuId}）吗？删除后无法恢复。`
    : '删除后数据无法恢复，确定继续吗？',
)

const columns = [
  { key: 'stuId', label: '学号', width: '100px', mono: true },
  { key: 'stuName', label: '姓名', width: '110px' },
  {
    key: 'sex',
    label: '性别',
    width: '80px',
    render: (value) => html`<t-badge tone=${value === '男' ? 'accent' : 'warning'}>${value || '-'}</t-badge>`,
  },
  { key: 'age', label: '年龄', width: '72px', align: 'right', mono: true },
  { key: 'tel', label: '联系电话', width: '140px', mono: true },
  { key: 'className', label: '所属班级', width: '130px' },
  { key: 'address', label: '家庭住址' },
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

async function loadClassOptions() {
  try {
    const res = await classesApi.options()
    classOptions.value = res.data || []
  } catch (e) {
    toastError('加载班级选项失败', e.message)
  }
}

async function load() {
  loading.value = true
  try {
    const res = await studentApi.list({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      keyword: keyword.value.trim(),
      cId: filterCId.value,
    })
    rows.value = res.data || []
    total.value = res.count || 0
  } catch (e) {
    toastError('加载学生列表失败', e.message)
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
  filterCId.value = ''
  pageNum.value = 1
  load()
}

function onFilterClassChange(event) {
  filterCId.value = event.detail.value
  search()
}

function onPageChange(event) {
  pageNum.value = event.detail.page
  load()
}

function openCreate() {
  editingId.value = null
  form.stuId = ''
  form.stuName = ''
  form.age = 18
  form.tel = ''
  form.sex = '男'
  form.address = ''
  form.cId = ''
  formError.value = ''
  dialogOpen.value = true
}

function openEdit(row) {
  editingId.value = row.stuId
  form.stuId = row.stuId || ''
  form.stuName = row.stuName || ''
  form.age = Number(row.age) || 18
  form.tel = row.tel || ''
  form.sex = row.sex || '男'
  form.address = row.address || ''
  form.cId = row.cId === null || row.cId === undefined ? '' : String(row.cId)
  formError.value = ''
  dialogOpen.value = true
}

function closeDialog() {
  if (submitting.value) return
  dialogOpen.value = false
}

function validate() {
  const stuId = form.stuId.trim()
  const stuName = form.stuName.trim()
  const tel = form.tel.trim()
  const address = form.address.trim()
  const age = Number(form.age)
  if (!stuId) return '学号不能为空'
  if (stuId.length > 30) return '学号长度不能超过 30 个字符'
  if (!stuName) return '姓名不能为空'
  if (stuName.length > 30) return '姓名长度不能超过 30 个字符'
  if (!Number.isFinite(age) || !Number.isInteger(age) || age < 1 || age > 150) return '年龄需为 1-150 之间的整数'
  if (!/^1[3-9]\d{9}$/.test(tel)) return '手机号格式不正确'
  if (form.sex !== '男' && form.sex !== '女') return '请选择性别'
  if (!address) return '家庭住址不能为空'
  if (address.length > 50) return '家庭住址长度不能超过 50 个字符'
  if (!form.cId) return '请选择所属班级'
  return ''
}

async function submit() {
  if (submitting.value) return
  formError.value = validate()
  if (formError.value) return
  submitting.value = true
  try {
    const payload = {
      stuId: form.stuId.trim(),
      stuName: form.stuName.trim(),
      age: Number(form.age),
      tel: form.tel.trim(),
      sex: form.sex,
      address: form.address.trim(),
      cId: Number(form.cId),
    }
    if (editing.value) {
      await studentApi.update(payload)
      toastSuccess('修改成功', `学生「${payload.stuName}」已更新`)
    } else {
      await studentApi.create(payload)
      toastSuccess('新增成功', `学生「${payload.stuName}」已创建`)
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
    await studentApi.remove(deleteTarget.value.stuId)
    toastSuccess('删除成功', `学生「${deleteTarget.value.stuName}」已删除`)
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
  loadClassOptions()
  load()
})
</script>