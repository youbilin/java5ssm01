import '@tactile/ui/tokens.css'
import '@tactile/ui/register'
import './styles/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initMotionDamping } from './utils/motion'

// 交互阻尼：速度倍率锁定 1x，角色弹簧参数由 styles/main.css 提供
initMotionDamping()

createApp(App).use(router).mount('#app')