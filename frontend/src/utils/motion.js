import { getMotionSpeed, setMotionSpeed } from '@tactile/ui/physics'

/**
 * 阻尼速度倍率：全局固定 1 倍（1x）。
 * 与 styles/main.css 中的 --t-motion-speed: 1 保持一致，
 * 保证 480Hz 弹簧引擎按真实时间步长积分，手感稳定、不加速也不减速。
 */
export const DAMPING_SPEED = 1

/**
 * 初始化交互阻尼配置：
 * 1. 显式将弹簧引擎的 motionSpeed 锁定为 1x；
 * 2. 把实际倍率写入 <html data-motion-speed>，便于调试与自动化校验。
 *
 * 各弹簧角色（tactile / glide / weighted / snappy）的刚度与阻尼
 * 通过 styles/main.css 中的 --t-spring-<role>-* 变量调校为临界阻尼。
 */
export function initMotionDamping() {
  setMotionSpeed(DAMPING_SPEED)
  const speed = getMotionSpeed()
  document.documentElement.dataset.motionSpeed = String(speed)
  return speed
}