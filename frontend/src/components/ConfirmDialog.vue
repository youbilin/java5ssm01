<template>
  <t-dialog
    :open="open"
    tone="danger"
    size="sm"
    :heading="heading"
    :description="description"
    @t-close="onClose"
  >
    <t-button slot="footer" variant="secondary" :disabled="loading" @click="cancel">取消</t-button>
    <t-button slot="footer" variant="danger" :loading="loading" @click="$emit('confirm')">
      {{ confirmLabel }}
    </t-button>
  </t-dialog>
</template>

<script setup>
const props = defineProps({
  open: { type: Boolean, default: false },
  heading: { type: String, default: '确认删除' },
  description: { type: String, default: '删除后数据无法恢复，确定继续吗？' },
  confirmLabel: { type: String, default: '确认删除' },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['update:open', 'confirm'])

function onClose() {
  if (!props.loading) emit('update:open', false)
}

function cancel() {
  emit('update:open', false)
}
</script>