import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 本地开发时后端地址，可通过环境变量 VITE_BACKEND_URL 覆盖
const backend = process.env.VITE_BACKEND_URL || 'http://127.0.0.1:8889'

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // 把 <t-*> 标签视为自定义元素（@tactile/ui Web Components），
          // 原样保留属性、事件名与子节点（包括 slot="..." 属性）
          isCustomElement: (tag) => tag.startsWith('t-'),
        },
      },
    }),
  ],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/user': backend,
      '/classes': backend,
      '/student': backend,
      '/dept': backend,
      '/emp': backend,
      '/dashboard': backend,
      '/actuator': backend,
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})