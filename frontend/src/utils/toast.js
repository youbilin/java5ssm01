/**
 * 全局消息提示：调用 App.vue 中常驻的 <t-toast id="global-toast"> 的 show 方法。
 * @tactile/ui 的 tone 取值为 neutral | success | danger
 */
export function toast(message, tone = 'neutral', detail = '') {
  const el = document.getElementById('global-toast')
  if (el && typeof el.show === 'function') {
    el.show(message, { tone, detail, duration: 3000 })
  } else {
    console.log(`[${tone}] ${message}${detail ? ' - ' + detail : ''}`)
  }
}

export const toastSuccess = (message, detail = '') => toast(message, 'success', detail)
export const toastError = (message, detail = '') => toast(message, 'danger', detail)