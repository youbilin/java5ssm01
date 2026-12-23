import { LitElement as c, css as g, html as m } from "lit";
import { property as o, state as d, query as p } from "lit/decorators.js";
import { SpringController as u } from "../../controllers/spring-controller.js";
import { sharedStyles as f } from "../../styles/shared.js";
var v = Object.defineProperty, r = (h, t, i, s) => {
  for (var a = void 0, e = h.length - 1, l; e >= 0; e--)
    (l = h[e]) && (a = l(t, i, a) || a);
  return a && v(t, i, a), a;
};
class n extends c {
  constructor() {
    super(...arguments), this.orientation = "horizontal", this.position = 50, this.min = 15, this.max = 85, this.disabled = !1, this.label = "Resize panels", this.dragging = !1, this.hovered = !1, this.clamped = !1, this.showHud = !1, this.springs = new u(this), this.handleScale = 1, this.handleLean = 0, this.handleKeyDown = (t) => {
      if (this.disabled) return;
      const i = t.shiftKey ? 10 : 2, s = this.orientation === "vertical" ? "ArrowUp" : "ArrowLeft", a = this.orientation === "vertical" ? "ArrowDown" : "ArrowRight";
      let e = null;
      t.key === s ? e = this.clamp(this.position - i) : t.key === a ? e = this.clamp(this.position + i) : t.key === "Home" ? e = this.min : t.key === "End" ? e = this.max : t.key === "Enter" && (e = 50), e !== null && (t.preventDefault(), this.clamped = e === this.min || e === this.max, this.position = e, this.posSpring?.setParams({ stiffness: 340, damping: 30, mass: 1, precision: 0.04 }), this.posSpring?.set(e), this.flashHud(), this.emit(e));
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.hudTimer && window.clearTimeout(this.hudTimer);
  }
  static {
    this.styles = [
      f,
      g`
      :host {
        display: block;
      }

      .container {
        display: grid;
        width: 100%;
        height: 100%;
        min-height: 140px;
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-card);
        overflow: hidden;
      }

      :host([orientation='horizontal']) .container,
      :host(:not([orientation])) .container {
        grid-template-columns: minmax(0, var(--_pos, 50%)) 1px minmax(0, 1fr);
      }

      :host([orientation='vertical']) .container {
        grid-template-rows: minmax(0, var(--_pos, 50%)) 1px minmax(0, 1fr);
      }

      .pane {
        min-width: 0;
        min-height: 0;
        overflow: hidden;
      }

      /* Precision 1px structural hairline rail with expanded invisible hit area */
      .divider {
        position: relative;
        z-index: 4;
        background-color: var(--t-hairline);
        cursor: col-resize;
        touch-action: none;
        outline: none;
        user-select: none;
        transition: background-color 140ms var(--t-ease-out);
      }

      .divider::before {
        content: '';
        position: absolute;
        inset: 0 -6px;
        cursor: col-resize;
      }

      :host([orientation='vertical']) .divider {
        cursor: row-resize;
      }

      :host([orientation='vertical']) .divider::before {
        inset: -6px 0;
        cursor: row-resize;
      }

      .divider:hover:not([data-disabled]) {
        background-color: var(--t-hairline-strong);
      }

      .divider[data-dragging] {
        background-color: var(--t-accent);
      }

      .divider[data-clamped] {
        background-color: var(--t-warning);
      }

      .divider[data-disabled] {
        cursor: default;
        opacity: 0.55;
      }

      .divider[data-disabled]::before {
        cursor: default;
      }

      .divider:focus-visible .handle {
        box-shadow: var(--t-focus-ring);
      }

      /* Delicate machined floating capsule handle */
      .handle {
        position: absolute;
        top: 50%;
        left: 50%;
        z-index: 5;
        width: 3.5px;
        height: 24px;
        border-radius: 99px;
        background-color: var(--t-bg-elevated);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 1px 3px light-dark(rgba(17, 17, 19, 0.14), rgba(0, 0, 0, 0.55));
        transform: translate3d(-50%, -50%, 0) scale3d(1, 1, 1);
        transform-origin: center;
        will-change: transform;
        pointer-events: none;
        transition:
          background-color 140ms var(--t-ease-out),
          box-shadow 140ms var(--t-ease-out);
      }

      :host([orientation='vertical']) .handle {
        width: 24px;
        height: 3.5px;
      }

      .divider:hover:not([data-disabled]) .handle {
        background-color: var(--t-bg-surface);
        box-shadow:
          inset 0 0 0 1px var(--t-fg-muted),
          0 2px 5px light-dark(rgba(17, 17, 19, 0.16), rgba(0, 0, 0, 0.6));
      }

      .divider[data-dragging] .handle {
        background-color: var(--t-accent);
        box-shadow:
          0 0 0 1px var(--t-accent),
          0 2px 8px light-dark(rgba(17, 17, 19, 0.2), rgba(0, 0, 0, 0.65));
      }

      .divider[data-clamped] .handle {
        background-color: var(--t-warning);
        box-shadow:
          0 0 0 1px var(--t-warning),
          0 2px 8px light-dark(rgba(217, 119, 6, 0.28), rgba(245, 158, 11, 0.35));
      }

      /* Live monospace ratio HUD pill */
      .hud {
        position: absolute;
        top: 50%;
        left: calc(100% + 12px);
        transform: translate3d(-4px, -50%, 0);
        z-index: 6;
        padding: 3px 7px;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-tooltip-bg);
        color: var(--t-tooltip-fg);
        box-shadow: var(--t-tooltip-shadow);
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        font-weight: 500;
        line-height: 1.25;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
        opacity: 0;
        transition:
          opacity 140ms var(--t-ease-out),
          transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      :host([orientation='vertical']) .hud {
        top: calc(100% + 12px);
        left: 50%;
        transform: translate3d(-50%, -4px, 0);
      }

      .hud[data-visible] {
        opacity: 1;
        transform: translate3d(0, -50%, 0);
      }

      :host([orientation='vertical']) .hud[data-visible] {
        transform: translate3d(-50%, 0, 0);
      }
    `
    ];
  }
  clamp(t) {
    return Math.min(this.max, Math.max(this.min, t));
  }
  flashHud() {
    this.showHud = !0, this.hudTimer && window.clearTimeout(this.hudTimer), this.hudTimer = window.setTimeout(() => {
      this.dragging || (this.showHud = !1, this.clamped = !1);
    }, 700);
  }
  paintHandle() {
    if (!this.handleEl) return;
    const t = this.handleScale, i = this.handleLean, s = t > 1.02 ? 1.18 : 1;
    this.orientation === "vertical" ? this.handleEl.style.transform = `translate3d(-50%, calc(-50% + ${i.toFixed(2)}px), 0) scale3d(${t.toFixed(3)}, ${s.toFixed(3)}, 1)` : this.handleEl.style.transform = `translate3d(calc(-50% + ${i.toFixed(2)}px), -50%, 0) scale3d(${s.toFixed(3)}, ${t.toFixed(3)}, 1)`;
  }
  syncHandleSpring() {
    this.handleSpring && (this.dragging ? this.handleSpring.set(1.55) : this.hovered ? this.handleSpring.set(1.28) : this.handleSpring.set(1));
  }
  firstUpdated() {
    this.posSpring = this.springs.create(this.clamp(this.position), "weighted", (t) => {
      this.containerEl?.style.setProperty("--_pos", `${t.toFixed(2)}%`);
    }), this.posSpring.setParams({ stiffness: 340, damping: 30, mass: 1, precision: 0.04 }), this.handleSpring = this.springs.create(1, "snappy", (t) => {
      this.handleScale = t, this.paintHandle();
    }), this.handleSpring.setParams({ stiffness: 460, damping: 30, mass: 1, precision: 4e-3 }), this.leanSpring = this.springs.create(0, "snappy", (t) => {
      this.handleLean = t, this.paintHandle();
    }), this.leanSpring.setParams({ stiffness: 500, damping: 28, mass: 1, precision: 0.02 }), this.containerEl?.style.setProperty("--_pos", `${this.clamp(this.position).toFixed(2)}%`);
  }
  updated(t) {
    if (t.has("position") && !this.dragging && this.posSpring) {
      const i = this.clamp(this.position);
      this.containerEl?.style.setProperty("--_pos", `${i.toFixed(2)}%`), this.posSpring.jump(i);
    }
    (t.has("dragging") || t.has("hovered")) && this.syncHandleSpring();
  }
  emit(t) {
    this.dispatchEvent(
      new CustomEvent("t-resize", {
        detail: { position: Number(t.toFixed(1)) },
        bubbles: !0,
        composed: !0
      })
    );
  }
  updateFromPointer(t) {
    if (!this.containerEl) return;
    const i = this.containerEl.getBoundingClientRect(), s = this.orientation === "vertical" ? (t.clientY - i.top) / i.height * 100 : (t.clientX - i.left) / i.width * 100, a = this.clamp(s), e = s - a;
    this.clamped = Math.abs(e) > 0.1, this.position = a, this.posSpring?.setParams({ stiffness: 1800, damping: 82, mass: 1, precision: 0.02 }), this.posSpring?.set(a), this.leanSpring?.set(this.clamped ? Math.tanh(e / 12) * 3 : 0), this.emit(a);
  }
  render() {
    const t = Math.round(this.position), i = 100 - t;
    return m`
      <div class="container" part="base">
        <div class="pane" part="start">
          <slot name="start"></slot>
        </div>
        <div
          class="divider"
          part="divider"
          role="separator"
          tabindex=${this.disabled ? -1 : 0}
          aria-label=${this.label}
          aria-orientation=${this.orientation}
          aria-valuemin=${String(this.min)}
          aria-valuemax=${String(this.max)}
          aria-valuenow=${String(t)}
          ?data-disabled=${this.disabled}
          ?data-dragging=${this.dragging}
          ?data-clamped=${this.clamped && (this.dragging || this.showHud)}
          @pointerenter=${() => {
      this.disabled || (this.hovered = !0);
    }}
          @pointerleave=${() => {
      this.hovered = !1;
    }}
          @pointerdown=${(s) => {
      this.disabled || (this.dragging = !0, this.showHud = !0, this.hudTimer && window.clearTimeout(this.hudTimer), s.currentTarget.setPointerCapture(s.pointerId), this.updateFromPointer(s));
    }}
          @pointermove=${(s) => {
      this.dragging && this.updateFromPointer(s);
    }}
          @pointerup=${() => {
      this.dragging && (this.dragging = !1, this.clamped = !1, this.leanSpring?.set(0), this.flashHud());
    }}
          @pointercancel=${() => {
      this.dragging = !1, this.clamped = !1, this.leanSpring?.set(0), this.showHud = !1;
    }}
          @dblclick=${() => {
      this.disabled || (this.position = 50, this.clamped = !1, this.leanSpring?.set(0), this.posSpring?.setParams({ stiffness: 340, damping: 30, mass: 1, precision: 0.04 }), this.posSpring?.set(50), this.flashHud(), this.emit(50));
    }}
          @keydown=${this.handleKeyDown}
        >
          <span class="handle" part="handle" aria-hidden="true"></span>
          <span class="hud" ?data-visible=${this.dragging || this.showHud} aria-hidden="true">
            ${t}% : ${i}%
          </span>
        </div>
        <div class="pane" part="end">
          <slot name="end"></slot>
        </div>
      </div>
    `;
  }
}
r([
  o({ type: String, reflect: !0 })
], n.prototype, "orientation");
r([
  o({ type: Number })
], n.prototype, "position");
r([
  o({ type: Number })
], n.prototype, "min");
r([
  o({ type: Number })
], n.prototype, "max");
r([
  o({ type: Boolean, reflect: !0 })
], n.prototype, "disabled");
r([
  o({ type: String })
], n.prototype, "label");
r([
  d()
], n.prototype, "dragging");
r([
  d()
], n.prototype, "hovered");
r([
  d()
], n.prototype, "clamped");
r([
  d()
], n.prototype, "showHud");
r([
  p(".container")
], n.prototype, "containerEl");
r([
  p(".handle")
], n.prototype, "handleEl");
export {
  n as TSplitPane
};
