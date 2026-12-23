<template>
  <div class="page-stack">
    <section class="panel">
      <div class="toolbar" style="margin-bottom: 14px">
        <div class="toolbar-left">
          <div class="search-box">
            <t-input
              :value="keyword"
              placeholder="按用户名 / 备注搜索"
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
          <t-button variant="ghost" @click="load">
            <span slot="prefix" v-html="icons.refresh"></span>
            刷新
          </t-button>
          <t-button variant="primary" @click="openCreate">新增用户</t-button>
        </div>
      </div>

      <div v-if="loading" class="loading-row">
        <t-spinner label="加载中…"></t-spinner>
      </div>
      <t-table
        v-else
        :columns="columns"
        :data="rows"
        row-key="userid"
        empty-label="暂无用户数据"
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

    <!-- 新增 / 编辑弹窗 -->
    <t-dialog
      :open="dialogOpen"
      size="md"
      :heading="editing ? '编辑用户' : '新增用户'"
      :description="editing ? '留空密码表示不修改原密码' : '创建一个新的系统登录账号'"
      @t-close="closeDialog"
    >
      <div class="form-grid">
        <t-input
          class="span-2"
          :value="form.username"
          label="用户名"
          placeholder="2-30 个字符"
          clearable
          @t-input="form.username = $event.detail.value"
        ></t-input>
        <t-input
          class="span-2"
          :value="form.password"
          type="password"
          :label="editing ? '新密码（可选）' : '密码'"
          :placeholder="editing ? '不修改请留空' : '3-30 个字符'"
          clearable
          @t-input="form.password = $event.detail.value"
        ></t-input>
        <t-input
          class="span-2"
          :value="form.remark"
          label="备注"
          placeholder="例如：管理员"
          clearable
          @t-input="form.remark = $event.detail.value"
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

    <!-- 删除确认 -->
    <ConfirmDialog
      v-model:open="confirmOpen"
      heading="删除用户"
      :description="deleteDescription"
      :loading="deleting"
      @confirm="doDelete"
    ></ConfirmDialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { html } from 'lit'
import { userApi } from '../api'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { icons } from '../utils/icons'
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
const form = reactive({ username: '', password: '', remark: '' })
const editing = computed(() => editingId.value !== null)

const confirmOpen = ref(false)
const deleting = ref(false)
const deleteTarget = ref(null)
const deleteDescription = computed(() =>
  deleteTarget.value
    ? `确定删除用户「${deleteTarget.value.username}」吗？删除后无法恢复。`
    : '删除后数据无法恢复，确定继续吗？',
)

const columns = [
  { key: 'userid', label: '编号', width: '90px', mono: true },
  { key: 'username', label: '用户名', width: '180px' },
  { key: 'remark', label: '备注' },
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
    const res = await userApi.list({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      keyword: keyword.value.trim(),
    })
    rows.value = res.data || []
    total.value = res.count || 0
  } catch (e) {
    toastError('加载用户列表失败', e.message)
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
  form.username = ''
  form.password = ''
  form.remark = ''
  formError.value = ''
  dialogOpen.value = true
}

function openEdit(row) {
  editingId.value = row.userid
  form.username = row.username || ''
  form.password = ''
  form.remark = row.remark || ''
  formError.value = ''
  dialogOpen.value = true
}

function closeDialog() {
  if (submitting.value) return
  dialogOpen.value = false
}

function validate() {
  const username = form.username.trim()
  if (username.length < 2 || username.length > 30) return '用户名长度需在 2-30 个字符之间'
  if (!editing.value && (form.password.length < 3 || form.password.length > 30)) {
    return '密码长度需在 3-30 个字符之间'
  }
  if (editing.value && form.password && (form.password.length < 3 || form.password.length > 30)) {
    return '新密码长度需在 3-30 个字符之间'
  }
  if (form.remark && form.remark.length > 100) return '备注长度不能超过 100 个字符'
  return ''
}

async function submit() {
  if (submitting.value) return
  formError.value = validate()
  if (formError.value) return
  submitting.value = true
  try {
    const payload = {
      username: form.username.trim(),
      remark: form.remark.trim(),
    }
    if (form.password) payload.password = form.password
    if (editing.value) {
      await userApi.update({ userid: editingId.value, ...payload })
      toastSuccess('修改成功', `用户「${payload.username}」已更新`)
    } else {
      await userApi.create(payload)
      toastSuccess('新增成功', `用户「${payload.username}」已创建`)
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
    await userApi.remove(deleteTarget.value.userid)
    toastSuccess('删除成功', `用户「${deleteTarget.value.username}」已删除`)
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