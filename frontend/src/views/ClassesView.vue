<template>
  <div class="page-stack">
    <section class="panel">
      <div class="toolbar" style="margin-bottom: 14px">
        <div class="toolbar-left">
          <div class="search-box">
            <t-input
              :value="keyword"
              placeholder="按班级名称 / 代码 / 地点搜索"
              clearable
              @t-input="keyword = $event.detail.value"
              @t-change="keyword = $event.detail.value"
              @keydown.enter="search"
            ></t-input>
          </div>
          <t-button variant="secondary" @click="search">搜索</t-button>
          <t-button variant="ghost" @click="resetSearch">重置</t-button>
        </div>
        <div class="toolbar-right">
          <t-button variant="ghost" @click="load">刷新</t-button>
          <t-button variant="primary" @click="openCreate">新增班级</t-button>
        </div>
      </div>

      <div v-if="loading" class="loading-row">
        <t-spinner label="加载中…"></t-spinner>
      </div>
      <t-table
        v-else
        :columns="columns"
        :data="rows"
        row-key="cId"
        empty-label="暂无班级数据"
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
      size="md"
      :heading="editing ? '编辑班级' : '新增班级'"
      :description="editing ? `正在编辑班级编号 ${form.cId}` : '填写班级基本信息'"
      @t-close="closeDialog"
    >
      <div class="form-grid">
        <t-input
          :value="form.className"
          label="班级名称"
          placeholder="例如：java05"
          clearable
          @t-input="form.className = $event.detail.value"
        ></t-input>
        <t-input
          :value="form.classCode"
          label="班级代码"
          placeholder="例如：java001"
          clearable
          @t-input="form.classCode = $event.detail.value"
        ></t-input>
        <t-input
          class="span-2"
          :value="form.location"
          label="上课地点"
          placeholder="例如：五楼509室"
          clearable
          @t-input="form.location = $event.detail.value"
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
      heading="删除班级"
      :description="deleteDescription"
      :loading="deleting"
      @confirm="doDelete"
    ></ConfirmDialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { html } from 'lit'
import { classesApi } from '../api'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { toastError, toastSuccess } from '../utils/toast'

const loading = ref(false)
const rows = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const keyword = ref('')

const dialogOpen = ref(false)
const editingId = ref(null)
const submitting = ref(false)
const formError = ref('')
const form = reactive({ cId: null, className: '', classCode: '', location: '' })
const editing = computed(() => editingId.value !== null)

const confirmOpen = ref(false)
const deleting = ref(false)
const deleteTarget = ref(null)
const deleteDescription = computed(() => {
  if (!deleteTarget.value) return '删除后数据无法恢复，确定继续吗？'
  const t = deleteTarget.value
  const extra = t.studentCount > 0 ? `该班级下现有 ${t.studentCount} 名学生，需先转移或删除学生后才能删除班级。` : '删除后无法恢复。'
  return `确定删除班级「${t.className}」吗？${extra}`
})

const columns = [
  { key: 'cId', label: '编号', width: '80px', mono: true },
  { key: 'className', label: '班级名称', width: '150px' },
  { key: 'classCode', label: '班级代码', width: '150px', mono: true },
  { key: 'location', label: '上课地点' },
  {
    key: 'studentCount',
    label: '学生人数',
    width: '120px',
    render: (value) => html`<t-badge tone=${Number(value) > 0 ? 'accent' : 'neutral'}>${Number(value) || 0} 人</t-badge>`,
  },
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

async function load() {
  loading.value = true
  try {
    const res = await classesApi.list({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      keyword: keyword.value.trim(),
    })
    rows.value = res.data || []
    total.value = res.count || 0
  } catch (e) {
    toastError('加载班级列表失败', e.message)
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
  pageNum.value = 1
  load()
}

function onPageChange(event) {
  pageNum.value = event.detail.page
  load()
}

function openCreate() {
  editingId.value = null
  form.cId = null
  form.className = ''
  form.classCode = ''
  form.location = ''
  formError.value = ''
  dialogOpen.value = true
}

function openEdit(row) {
  editingId.value = row.cId
  form.cId = row.cId
  form.className = row.className || ''
  form.classCode = row.classCode || ''
  form.location = row.location || ''
  formError.value = ''
  dialogOpen.value = true
}

function closeDialog() {
  if (submitting.value) return
  dialogOpen.value = false
}

function validate() {
  const name = form.className.trim()
  const code = form.classCode.trim()
  const location = form.location.trim()
  if (!name) return '班级名称不能为空'
  if (name.length > 30) return '班级名称长度不能超过 30 个字符'
  if (!code) return '班级代码不能为空'
  if (code.length > 30) return '班级代码长度不能超过 30 个字符'
  if (location.length > 60) return '上课地点长度不能超过 60 个字符'
  return ''
}

async function submit() {
  if (submitting.value) return
  formError.value = validate()
  if (formError.value) return
  submitting.value = true
  try {
    const payload = {
      className: form.className.trim(),
      classCode: form.classCode.trim(),
      location: form.location.trim(),
    }
    if (editing.value) {
      await classesApi.update({ cId: editingId.value, ...payload })
      toastSuccess('修改成功', `班级「${payload.className}」已更新`)
    } else {
      await classesApi.create(payload)
      toastSuccess('新增成功', `班级「${payload.className}」已创建`)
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
    await classesApi.remove(deleteTarget.value.cId)
    toastSuccess('删除成功', `班级「${deleteTarget.value.className}」已删除`)
    confirmOpen.value = false
    if (rows.value.length === 1 && pageNum.value > 1) pageNum.value -= 1
    load()
  } catch (e) {
    toastError('删除失败', e.message)
  } finally {
    deleting.value = false
  }
}

onMounted(load)
</script>