import { LitElement as f, css as x, nothing as y, html as m } from "lit";
import { property as u, state as v, query as S } from "lit/decorators.js";
import { repeat as b } from "lit/directives/repeat.js";
import { SpringValue as c } from "../../physics/spring-engine.js";
import { sharedStyles as w } from "../../styles/shared.js";
var k = Object.defineProperty, o = (h, t, e, s) => {
  for (var i = void 0, r = h.length - 1, a; r >= 0; r--)
    (a = h[r]) && (i = a(t, e, i) || i);
  return i && k(t, e, i), i;
};
const T = { stiffness: 380, damping: 32, mass: 1, precision: 2e-3 }, g = { stiffness: 360, damping: 32, mass: 1, precision: 0.05 }, $ = { stiffness: 1500, damping: 72, mass: 1, precision: 8e-3 };
class d extends f {
  constructor() {
    super(...arguments), this.duration = 3200, this.maxVisible = 3, this.items = [], this.expanded = !1, this.nextId = 1, this.handleStackEnter = () => {
      this.expanded || (this.expanded = !0, this.pauseTimers(), this.layoutStack());
    }, this.handleStackLeave = () => {
      this.expanded && (this.expanded = !1, this.layoutStack(), this.resumeTimers());
    };
  }
  static {
    this.styles = [
      w,
      x`
      [popover] {
        position: fixed;
        inset: auto 20px 20px auto;
        margin: 0;
        padding: 0;
        border: 0;
        background: transparent;
        overflow: visible;
        width: min(340px, calc(100vw - 40px));
        pointer-events: none;
      }

      .stack {
        position: relative;
        width: 100%;
        min-height: 1px;
        pointer-events: none;
      }

      .toast-card {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 100%;
        padding: 11px 14px;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-elevated);
        color: var(--t-fg-primary);
        box-shadow: var(--t-shadow-dialog);
        transform-origin: center bottom;
        will-change: transform, opacity;
        pointer-events: auto;
      }

      /* Invisible hover bridge across vertical gaps when fanned out */
      .toast-card::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        top: -10px;
        height: 10px;
      }

      .toast-card[data-leaving] {
        pointer-events: none;
      }

      .row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
      }

      .indicator {
        width: 7px;
        height: 7px;
        margin-top: 5px;
        border-radius: var(--t-radius-pill);
        background: var(--t-accent);
        flex-shrink: 0;
      }

      [data-tone='success'] .indicator {
        background: var(--t-success);
      }

      [data-tone='danger'] .indicator {
        background: var(--t-danger);
      }

      .copy {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .title {
        font-size: var(--t-text-sm);
        font-weight: 600;
        color: var(--t-fg-primary);
        line-height: var(--t-leading-tight);
      }

      .detail {
        font-size: var(--t-text-xs);
        color: var(--t-fg-secondary);
        line-height: var(--t-leading-normal);
      }

      .dismiss {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 20px;
        height: 20px;
        padding: 0;
        margin: -2px -4px 0 0;
        border: 0;
        border-radius: var(--t-radius-xs);
        background: transparent;
        color: var(--t-fg-muted);
        cursor: pointer;
        flex-shrink: 0;
        opacity: 0;
        transition:
          opacity 140ms var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out),
          color var(--t-dur-fast) var(--t-ease-out);
      }

      .dismiss::after {
        content: '';
        position: absolute;
        inset: -5px;
      }

      .toast-card:hover .dismiss,
      .dismiss:focus-visible {
        opacity: 1;
      }

      .dismiss:hover {
        background: var(--t-hover-fill);
        color: var(--t-fg-primary);
      }

      .dismiss:focus-visible {
        box-shadow: var(--t-focus-ring);
        outline: none;
      }
    `
    ];
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    for (const t of this.items)
      window.clearTimeout(t.timer), t.entrySpring.stop(), t.ySpring.stop(), t.scaleSpring.stop(), t.opacitySpring.stop();
    this.items = [];
  }
  getCardEl(t) {
    return this.renderRoot.querySelector(`.toast-card[data-id='${t}']`);
  }
  paintItem(t) {
    const e = this.getCardEl(t.id);
    if (!e) return;
    const s = t.entrySpring.value, i = t.ySpring.value + (1 - s) * 16, r = t.scaleSpring.value * (0.95 + 0.05 * s), a = Math.min(1, Math.max(0, t.opacitySpring.value * Math.min(1, s * 1.25)));
    e.style.transform = `translate3d(0, ${i.toFixed(2)}px, 0) scale3d(${r.toFixed(4)}, ${r.toFixed(4)}, 1)`, e.style.opacity = a.toFixed(3);
  }
  layoutStack() {
    const t = this.items.filter((s) => !s.leaving);
    let e = 0;
    for (let s = 0; s < t.length; s++) {
      const i = t[s], r = this.getCardEl(i.id);
      if (r && (r.style.zIndex = String(100 - s)), this.expanded) {
        const a = r?.offsetHeight ?? 52;
        i.ySpring.set(-e), i.scaleSpring.set(1), i.opacitySpring.set(1), e += a + 8;
      } else {
        const a = Math.min(s, 2), p = a === 0 ? 0 : a === 1 ? -10 : -19, l = a === 0 ? 1 : a === 1 ? 0.94 : 0.88, n = a === 0 ? 1 : a === 1 ? 0.86 : 0.66;
        i.ySpring.set(p), i.scaleSpring.set(l), i.opacitySpring.set(n);
      }
    }
  }
  startTimer(t) {
    window.clearTimeout(t.timer), !(t.remainingMs <= 0 || t.leaving || this.expanded) && (t.startedAt = performance.now(), t.timer = window.setTimeout(() => this.dismiss(t.id), t.remainingMs));
  }
  pauseTimers() {
    const t = performance.now();
    for (const e of this.items)
      e.timer !== void 0 && (window.clearTimeout(e.timer), e.timer = void 0, e.remainingMs = Math.max(300, e.remainingMs - (t - e.startedAt)));
  }
  resumeTimers() {
    for (const t of this.items)
      this.startTimer(t);
  }
  show(t, e) {
    const s = this.nextId++, i = e?.duration ?? this.duration, r = {
      id: s,
      message: t,
      detail: e?.detail ?? "",
      tone: e?.tone ?? "neutral",
      duration: i,
      remainingMs: i,
      startedAt: performance.now(),
      leaving: !1,
      entrySpring: null,
      ySpring: null,
      scaleSpring: null,
      opacitySpring: null
    }, a = () => this.paintItem(r);
    r.entrySpring = new c(0, T, a, () => {
      r.leaving && this.removeItem(r.id);
    }), r.ySpring = new c(0, g, a), r.scaleSpring = new c(1, g, a), r.opacitySpring = new c(1, g, a);
    const p = [r, ...this.items], l = p.filter((n) => !n.leaving);
    if (l.length > this.maxVisible)
      for (const n of l.slice(this.maxVisible))
        this.dismiss(n.id);
    return this.items = p, this.updateComplete.then(() => {
      const n = this.popoverEl;
      n && !n.matches(":popover-open") && n.showPopover(), r.entrySpring.jump(0), r.entrySpring.set(1), this.layoutStack(), this.startTimer(r);
    }), s;
  }
  dismiss(t) {
    const e = this.items.find((s) => s.id === t);
    !e || e.leaving || (e.leaving = !0, window.clearTimeout(e.timer), e.timer = void 0, e.entrySpring.setParams($), e.entrySpring.set(0), this.requestUpdate(), this.layoutStack());
  }
  hide(t) {
    if (t !== void 0) {
      this.dismiss(t);
      return;
    }
    for (const e of [...this.items])
      this.dismiss(e.id);
  }
  removeItem(t) {
    const e = this.items.findIndex((i) => i.id === t);
    if (e === -1) return;
    const [s] = this.items.splice(e, 1);
    if (s.entrySpring.stop(), s.ySpring.stop(), s.scaleSpring.stop(), s.opacitySpring.stop(), this.items = [...this.items], this.items.length === 0) {
      this.expanded = !1;
      const i = this.popoverEl;
      i?.matches(":popover-open") && i.hidePopover();
    } else
      this.updateComplete.then(() => this.layoutStack());
  }
  render() {
    return m`
      <div
        popover="manual"
        part="base"
        role="region"
        aria-label="Notifications"
        @pointerenter=${this.handleStackEnter}
        @pointerleave=${this.handleStackLeave}
      >
        <div class="stack">
          ${b(
      this.items,
      (t) => t.id,
      (t) => m`
              <div
                class="toast-card"
                part="item"
                role="status"
                aria-live="polite"
                data-id=${t.id}
                data-tone=${t.tone}
                ?data-leaving=${t.leaving}
              >
                <div class="row">
                  <span class="indicator" aria-hidden="true"></span>
                  <div class="copy">
                    <span class="title">${t.message}</span>
                    ${t.detail ? m`<span class="detail">${t.detail}</span>` : y}
                  </div>
                  <button
                    type="button"
                    class="dismiss"
                    aria-label="Dismiss notification"
                    @click=${() => this.dismiss(t.id)}
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                    >
                      <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" />
                    </svg>
                  </button>
                </div>
              </div>
            `
    )}
        </div>
      </div>
    `;
  }
}
o([
  u({ type: Number })
], d.prototype, "duration");
o([
  u({ type: Number, attribute: "max-visible" })
], d.prototype, "maxVisible");
o([
  v()
], d.prototype, "items");
o([
  v()
], d.prototype, "expanded");
o([
  S("[popover]")
], d.prototype, "popoverEl");
export {
  d as TToast
};
