import { LitElement as v, css as y, nothing as p, html as c } from "lit";
import { property as g, query as l } from "lit/decorators.js";
import { SpringController as w } from "../../controllers/spring-controller.js";
import { sharedStyles as E } from "../../styles/shared.js";
var S = Object.defineProperty, n = (x, t, i, e) => {
  for (var r = void 0, s = x.length - 1, a; s >= 0; s--)
    (a = x[s]) && (r = a(t, i, r) || r);
  return r && S(t, i, r), r;
};
const u = 28, m = 2, f = { stiffness: 280, damping: 22, mass: 1, precision: 0.08 }, Y = { stiffness: 300, damping: 26, mass: 1, precision: 0.15 }, T = () => typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
class h extends v {
  constructor() {
    super(...arguments), this.orientation = "vertical", this.type = "hover", this.showProgress = !1, this.label = "", this.springs = new w(this), this.rafPending = !1, this.hovered = !1, this.dragging = null, this.activeAxis = "y", this.thumbYSize = u, this.thumbXSize = u, this.thumbYOffset = 0, this.thumbXOffset = 0, this.thumbYTravel = 0, this.thumbXTravel = 0, this.maxScrollY = 0, this.maxScrollX = 0, this.lastHudPct = -1, this.paintThumbY = () => {
      const t = this.thumbYEl;
      if (!t) return;
      const i = this.overYSpring?.value ?? 0;
      let e = 1, r = 1, s = "center center";
      if (Math.abs(i) > 0.25) {
        const a = Math.min(0.18, Math.abs(i) / 68);
        e = 1 - a, r = 1 + a * 0.65, s = i > 0 ? "center top" : "center bottom";
      }
      t.style.transformOrigin = s, t.style.transform = `translate3d(0, ${this.thumbYOffset.toFixed(2)}px, 0) scale3d(${r.toFixed(4)}, ${e.toFixed(4)}, 1)`, this.railYEl && (i > 0.4 ? this.railYEl.setAttribute("data-hit", "start") : i < -0.4 ? this.railYEl.setAttribute("data-hit", "end") : this.railYEl.removeAttribute("data-hit"));
    }, this.paintThumbX = () => {
      const t = this.thumbXEl;
      if (!t) return;
      const i = this.overXSpring?.value ?? 0;
      let e = 1, r = 1, s = "center center";
      if (Math.abs(i) > 0.25) {
        const a = Math.min(0.18, Math.abs(i) / 68);
        e = 1 - a, r = 1 + a * 0.65, s = i > 0 ? "left center" : "right center";
      }
      t.style.transformOrigin = s, t.style.transform = `translate3d(${this.thumbXOffset.toFixed(2)}px, 0, 0) scale3d(${e.toFixed(4)}, ${r.toFixed(4)}, 1)`, this.railXEl && (i > 0.4 ? this.railXEl.setAttribute("data-hit", "start") : i < -0.4 ? this.railXEl.setAttribute("data-hit", "end") : this.railXEl.removeAttribute("data-hit"));
    }, this.paintContentOver = () => {
      const t = this.contentEl;
      if (!t) return;
      const i = this.overXSpring?.value ?? 0, e = this.overYSpring?.value ?? 0;
      Math.abs(i) < 0.05 && Math.abs(e) < 0.05 ? t.style.transform = "" : t.style.transform = `translate3d(${i.toFixed(2)}px, ${e.toFixed(2)}px, 0)`, this.paintThumbY(), this.paintThumbX();
    }, this.paintHud = () => {
      const t = this.hudEl;
      if (!t || !this.showProgress || !this.hudSpring || !this.hudPosSpring) return;
      const i = Math.max(0, Math.min(1, this.hudSpring.value)), e = 0.86 + 0.14 * i, r = this.hudPosSpring.value;
      if (t.style.opacity = i.toFixed(3), this.activeAxis === "y" || this.orientation === "vertical") {
        const s = Math.max(4, Math.min(Math.max(4, this.clientHeight - 24), r + 4)), a = (1 - i) * 6;
        t.style.transform = `translate3d(${a.toFixed(2)}px, ${s.toFixed(2)}px, 0) scale3d(${e.toFixed(4)}, ${e.toFixed(4)}, 1)`;
      } else {
        const s = Math.max(4, Math.min(Math.max(4, this.clientWidth - 38), r + 4)), a = (1 - i) * 6;
        t.style.transform = `translate3d(${s.toFixed(2)}px, ${a.toFixed(2)}px, 0) scale3d(${e.toFixed(4)}, ${e.toFixed(4)}, 1)`;
      }
    }, this.scheduleMeasure = () => {
      this.rafPending || (this.rafPending = !0, requestAnimationFrame(() => {
        this.rafPending = !1, this.measure();
      }));
    }, this.handleWheel = (t) => {
      const i = this.viewportEl;
      if (!i || t.ctrlKey) return;
      const e = Math.max(0, i.scrollHeight - i.clientHeight), r = Math.max(0, i.scrollWidth - i.clientWidth), s = this.normalizeDelta(t.deltaX, t.deltaMode, i.clientWidth), a = this.normalizeDelta(t.deltaY, t.deltaMode, i.clientHeight);
      if (this.orientation !== "horizontal" && e > 1 && Math.abs(a) >= Math.abs(s)) {
        if (a < 0 && i.scrollTop <= 0.5) {
          t.preventDefault(), this.activeAxis = "y", this.pushRubberBand("y", a);
          return;
        }
        if (a > 0 && i.scrollTop >= e - 1) {
          t.preventDefault(), this.activeAxis = "y", this.pushRubberBand("y", a);
          return;
        }
        this.activeAxis = "y";
        return;
      }
      if (this.orientation === "horizontal" && r > 1) {
        const o = Math.abs(a) > Math.abs(s) ? a : s;
        if (o === 0) return;
        if (o < 0 && i.scrollLeft <= 0.5) {
          t.preventDefault(), this.activeAxis = "x", this.pushRubberBand("x", o);
          return;
        }
        if (o > 0 && i.scrollLeft >= r - 1) {
          t.preventDefault(), this.activeAxis = "x", this.pushRubberBand("x", o);
          return;
        }
        Math.abs(a) > Math.abs(s) && (t.preventDefault(), this.activeAxis = "x", i.scrollLeft += o);
        return;
      }
      this.orientation === "both" && r > 1 && Math.abs(s) > Math.abs(a) && (s < 0 && i.scrollLeft <= 0.5 || s > 0 && i.scrollLeft >= r - 1) && (t.preventDefault(), this.activeAxis = "x", this.pushRubberBand("x", s));
    }, this.handleScroll = () => {
      const t = this.viewportEl;
      t && (this.orientation !== "horizontal" && (this.maxScrollY = Math.max(0, t.scrollHeight - t.clientHeight), this.syncYVisuals(t.scrollTop), this.updateEdges(t.scrollTop)), this.orientation !== "vertical" && (this.maxScrollX = Math.max(0, t.scrollWidth - t.clientWidth), this.syncXVisuals(t.scrollLeft)), this.revealHud(), this.type !== "always" && (this.reveal(), this.scheduleHide(900)));
    }, this.handlePointerEnter = () => {
      this.hovered = !0, this.type === "hover" && (this.scheduleMeasure(), this.reveal());
    }, this.handlePointerLeave = () => {
      this.hovered = !1, this.type === "hover" && this.scheduleHide(300);
    }, this.handleRailPointerDown = (t, i) => {
      if (i.button !== 0 || i.target !== i.currentTarget) return;
      const e = this.viewportEl, r = t === "y" ? this.thumbYEl : this.thumbXEl;
      if (!e || !r) return;
      i.preventDefault(), this.activeAxis = t;
      const s = r.getBoundingClientRect();
      if (t === "y") {
        const a = i.clientY < s.top + s.height / 2 ? -1 : 1;
        e.scrollBy({ top: a * e.clientHeight * 0.85, behavior: "smooth" });
      } else {
        const a = i.clientX < s.left + s.width / 2 ? -1 : 1;
        e.scrollBy({ left: a * e.clientWidth * 0.85, behavior: "smooth" });
      }
      this.reveal(), this.revealHud();
    }, this.handleThumbPointerDown = (t, i) => {
      if (i.button !== 0) return;
      const e = this.viewportEl, r = t === "y" ? this.railYEl : this.railXEl, s = i.currentTarget;
      if (!e || !r) return;
      i.preventDefault(), i.stopPropagation(), this.measure();
      const a = t === "y" ? this.maxScrollY : this.maxScrollX, o = t === "y" ? r.clientHeight - m * 2 : r.clientWidth - m * 2, d = t === "y" ? s.offsetHeight : s.offsetWidth, b = Math.max(1, o - d);
      this.activeAxis = t, this.dragging = {
        axis: t,
        startPointer: t === "y" ? i.clientY : i.clientX,
        startScroll: t === "y" ? e.scrollTop : e.scrollLeft,
        maxScroll: a,
        trackTravel: b,
        pointerId: i.pointerId
      }, s.setAttribute("data-dragging", ""), s.setPointerCapture(i.pointerId), this.reveal(), this.revealHud();
    }, this.handleThumbPointerMove = (t) => {
      const i = this.dragging, e = this.viewportEl;
      if (!i || !e || t.pointerId !== i.pointerId) return;
      const s = (i.axis === "y" ? t.clientY : t.clientX) - i.startPointer, a = Math.max(
        0,
        Math.min(i.maxScroll, i.startScroll + s * i.maxScroll / i.trackTravel)
      );
      i.axis === "y" ? (e.scrollTop = a, this.syncYVisuals(e.scrollTop)) : (e.scrollLeft = a, this.syncXVisuals(e.scrollLeft));
    }, this.handleThumbPointerUp = (t) => {
      const i = this.dragging;
      if (!i || t.pointerId !== i.pointerId) return;
      const e = t.currentTarget;
      e.removeAttribute("data-dragging"), e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId), this.dragging = null, this.showProgress && (window.clearTimeout(this.hudTimer), this.hudTimer = window.setTimeout(() => {
        this.dragging || this.hudSpring?.set(0);
      }, 420)), (this.type === "scroll" || this.type === "hover" && !this.hovered) && this.scheduleHide(this.type === "scroll" ? 900 : 300);
    };
  }
  static {
    this.styles = [
      E,
      y`
      :host {
        display: block;
        position: relative;
        min-width: 0;
        max-width: 100%;
        overflow: hidden;
      }

      .viewport {
        max-height: var(--t-scroll-area-max-height, none);
        height: 100%;
        overflow: auto;
        scrollbar-width: none;
        overscroll-behavior: contain;
        outline: none;
        border-radius: inherit;
      }

      .viewport::-webkit-scrollbar {
        display: none;
      }

      :host([orientation='vertical']) .viewport {
        overflow-x: hidden;
      }

      :host([orientation='horizontal']) .viewport {
        overflow-y: hidden;
      }

      .content {
        will-change: transform;
      }

      :host([orientation='horizontal']) .content {
        display: inline-block;
        min-width: 100%;
        width: max-content;
      }

      .viewport:focus-visible {
        box-shadow: inset 0 0 0 1.5px var(--t-accent);
      }

      .edge {
        position: absolute;
        left: 0;
        right: 0;
        height: 1px;
        background: var(--t-hairline-strong);
        pointer-events: none;
        opacity: 0;
        transition: opacity var(--t-dur-fast) var(--t-ease-out);
      }

      .edge-top {
        top: 0;
      }

      .edge-bottom {
        bottom: 0;
      }

      .edge[data-visible] {
        opacity: 1;
      }

      /* Vernier Track Rail */
      .rail {
        position: absolute;
        opacity: 0;
        user-select: none;
        touch-action: none;
        z-index: 2;
      }

      .rail[data-hidden] {
        display: none;
      }

      .rail[data-axis='y'] {
        top: 4px;
        bottom: 4px;
        right: 2px;
        width: 14px;
      }

      .rail[data-axis='x'] {
        left: 4px;
        right: 4px;
        bottom: 2px;
        height: 14px;
      }

      /* Perpendicular end-stop calibration ticks */
      .cap {
        position: absolute;
        background: var(--t-hairline-strong);
        pointer-events: none;
        transition: background-color 140ms var(--t-ease-out);
      }

      .rail[data-axis='y'] .cap {
        left: 50%;
        width: 5px;
        height: 1px;
        transform: translateX(-50%);
      }

      .rail[data-axis='y'] .cap-start {
        top: 0;
      }

      .rail[data-axis='y'] .cap-end {
        bottom: 0;
      }

      .rail[data-axis='x'] .cap {
        top: 50%;
        width: 1px;
        height: 5px;
        transform: translateY(-50%);
      }

      .rail[data-axis='x'] .cap-start {
        left: 0;
      }

      .rail[data-axis='x'] .cap-end {
        right: 0;
      }

      .rail[data-hit='start'] .cap-start,
      .rail[data-hit='end'] .cap-end {
        background: var(--t-accent);
      }

      /* 1px etched centerline + reading progress filament */
      .axis {
        position: absolute;
        background: var(--t-hairline);
        pointer-events: none;
        overflow: hidden;
      }

      .rail[data-axis='y'] .axis {
        top: 2px;
        bottom: 2px;
        left: 50%;
        width: 1px;
        transform: translateX(-50%);
      }

      .rail[data-axis='x'] .axis {
        left: 2px;
        right: 2px;
        top: 50%;
        height: 1px;
        transform: translateY(-50%);
      }

      .axis-fill {
        position: absolute;
        inset: 0;
        background: var(--t-accent);
        opacity: 0.65;
        will-change: transform;
      }

      .axis-fill[data-axis='y'] {
        transform-origin: center top;
        transform: scaleY(0);
      }

      .axis-fill[data-axis='x'] {
        transform-origin: left center;
        transform: scaleX(0);
      }

      /* Machined Rectangular-Chamfered Shuttle Carriage */
      .thumb {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 3px;
        background: var(--t-bg-elevated);
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 1px 0 var(--t-btn-sec-lip);
        cursor: grab;
        transform-origin: center center;
        will-change: transform;
        transition:
          background-color 110ms var(--t-ease-out),
          box-shadow 110ms var(--t-ease-out),
          width 120ms var(--t-ease-out),
          height 120ms var(--t-ease-out),
          margin 120ms var(--t-ease-out);
      }

      .thumb[data-axis='y'] {
        top: 2px;
        left: 50%;
        width: 7px;
        margin-left: -3.5px;
      }

      .rail[data-axis='y']:hover .thumb[data-axis='y'] {
        width: 10px;
        margin-left: -5px;
      }

      .thumb[data-axis='y'][data-dragging] {
        width: 11px;
        margin-left: -5.5px;
      }

      .thumb[data-axis='x'] {
        left: 2px;
        top: 50%;
        height: 7px;
        margin-top: -3.5px;
      }

      .rail[data-axis='x']:hover .thumb[data-axis='x'] {
        height: 10px;
        margin-top: -5px;
      }

      .thumb[data-axis='x'][data-dragging] {
        height: 11px;
        margin-top: -5.5px;
      }

      .rail:hover .thumb {
        box-shadow:
          inset 0 0 0 1px var(--t-accent),
          0 1px 0 var(--t-btn-sec-lip);
      }

      .thumb[data-dragging] {
        background: var(--t-btn-pri-bg);
        box-shadow: var(--t-btn-pri-shadow);
        cursor: grabbing;
      }

      /* Machined Grip Cluster: flanking hairlines + center accent index pip */
      .grip {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 2.5px;
        pointer-events: none;
      }

      .thumb[data-axis='y'] .grip {
        flex-direction: column;
      }

      .thumb[data-axis='x'] .grip {
        flex-direction: row;
      }

      .pip {
        display: block;
        border-radius: 1px;
        background: var(--t-accent);
        transition: background-color 110ms var(--t-ease-out);
      }

      .thumb[data-axis='y'] .pip {
        width: 3px;
        height: 2px;
      }

      .thumb[data-axis='x'] .pip {
        width: 2px;
        height: 3px;
      }

      .thumb[data-dragging] .pip {
        background: var(--t-accent-fg);
      }

      .tick {
        display: block;
        background: var(--t-fg-muted);
        opacity: 0;
        transition:
          opacity 120ms var(--t-ease-out),
          background-color 110ms var(--t-ease-out);
      }

      .thumb[data-axis='y'] .tick {
        width: 4px;
        height: 1px;
      }

      .thumb[data-axis='x'] .tick {
        width: 1px;
        height: 4px;
      }

      .rail:hover .tick,
      .thumb[data-dragging] .tick {
        opacity: 0.55;
      }

      .thumb[data-dragging] .tick {
        background: var(--t-accent-fg);
        opacity: 0.42;
      }

      /* Telemetry HUD Readout */
      .hud {
        position: absolute;
        top: 0;
        right: 20px;
        z-index: 3;
        pointer-events: none;
        padding: 2px 6px;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-elevated);
        color: var(--t-fg-primary);
        font-family: var(--t-font-mono);
        font-size: 10px;
        font-weight: 500;
        line-height: 1.25;
        font-variant-numeric: tabular-nums;
        box-shadow:
          inset 0 0 0 1px var(--t-hairline-strong),
          0 4px 12px -4px var(--t-dialog-ambient);
        opacity: 0;
        transform-origin: center center;
        will-change: transform, opacity;
      }

      :host([orientation='horizontal']) .hud {
        top: auto;
        right: auto;
        left: 0;
        bottom: 20px;
      }

      @media (forced-colors: active) {
        .thumb {
          outline: 1px solid CanvasText;
          background: Canvas;
        }
        .pip {
          background: Highlight;
        }
        .hud {
          outline: 1px solid CanvasText;
        }
      }
    `
    ];
  }
  get viewport() {
    return this.viewportEl ?? null;
  }
  scrollToTop(t = !0) {
    this.viewportEl?.scrollTo({
      top: 0,
      behavior: t ? "smooth" : "auto"
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("pointerenter", this.handlePointerEnter), this.addEventListener("pointerleave", this.handlePointerLeave);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("pointerenter", this.handlePointerEnter), this.removeEventListener("pointerleave", this.handlePointerLeave), this.viewportEl?.removeEventListener("wheel", this.handleWheel), window.clearTimeout(this.hideTimer), window.clearTimeout(this.hudTimer), this.resizeObserver?.disconnect(), this.resizeObserver = void 0;
  }
  updateEdges(t) {
    const i = this.maxScrollY > 1;
    this.edgeTopEl && this.edgeTopEl.toggleAttribute("data-visible", i && t > 1), this.edgeBottomEl && this.edgeBottomEl.toggleAttribute("data-visible", i && t < this.maxScrollY - 1);
  }
  updateHud(t, i) {
    !this.showProgress || !this.hudEl || (t !== this.lastHudPct && (this.lastHudPct = t, this.hudEl.textContent = `${t}%`), this.hudPosSpring && (this.dragging ? this.hudPosSpring.jump(i) : this.hudPosSpring.set(i)));
  }
  firstUpdated() {
    const t = this.type === "always" ? 1 : 0;
    this.opacitySpring = this.springs.create(t, "snappy", (i) => {
      const e = Math.min(1, Math.max(0, i)).toFixed(3);
      this.railYEl && (this.railYEl.style.opacity = e), this.railXEl && (this.railXEl.style.opacity = e);
    }), this.railYEl && (this.railYEl.style.opacity = String(t)), this.railXEl && (this.railXEl.style.opacity = String(t)), this.overYSpring = this.springs.create(0, "snappy", this.paintContentOver), this.overYSpring.setParams(f), this.overXSpring = this.springs.create(0, "snappy", this.paintContentOver), this.overXSpring.setParams(f), this.hudSpring = this.springs.create(0, "snappy", this.paintHud), this.hudPosSpring = this.springs.create(0, "glide", this.paintHud), this.hudPosSpring.setParams(Y), this.viewportEl?.addEventListener("wheel", this.handleWheel, { passive: !1 }), typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(() => this.scheduleMeasure()), this.resizeObserver.observe(this), this.viewportEl && this.resizeObserver.observe(this.viewportEl), this.contentEl && this.resizeObserver.observe(this.contentEl)), this.scheduleMeasure();
  }
  updated(t) {
    t.has("type") && this.opacitySpring && (window.clearTimeout(this.hideTimer), this.type === "always" ? this.opacitySpring.set(1) : this.type === "hover" && this.hovered ? this.opacitySpring.set(1) : this.dragging || this.opacitySpring.set(0)), (t.has("orientation") || t.has("showProgress")) && this.scheduleMeasure();
  }
  measure() {
    const t = this.viewportEl;
    if (!t) return;
    const i = this.orientation !== "horizontal", e = this.orientation !== "vertical";
    if (i && this.railYEl && this.thumbYEl) {
      const r = t.scrollHeight, s = t.clientHeight;
      this.maxScrollY = Math.max(0, r - s);
      const a = this.maxScrollY > 1;
      if (this.railYEl.toggleAttribute("data-hidden", !a), a) {
        const o = Math.max(0, this.railYEl.clientHeight - m * 2), d = Math.min(o, Math.max(u, s / r * o));
        this.thumbYSize = d, this.thumbYTravel = Math.max(0, o - d), this.thumbYEl.style.height = `${d.toFixed(1)}px`, this.syncYVisuals(t.scrollTop);
      } else
        this.thumbYTravel = 0;
      this.updateEdges(t.scrollTop);
    } else
      this.maxScrollY = 0, this.edgeTopEl?.removeAttribute("data-visible"), this.edgeBottomEl?.removeAttribute("data-visible");
    if (e && this.railXEl && this.thumbXEl) {
      const r = t.scrollWidth, s = t.clientWidth;
      this.maxScrollX = Math.max(0, r - s);
      const a = this.maxScrollX > 1;
      if (this.railXEl.toggleAttribute("data-hidden", !a), a) {
        const o = Math.max(0, this.railXEl.clientWidth - m * 2), d = Math.min(o, Math.max(u, s / r * o));
        this.thumbXSize = d, this.thumbXTravel = Math.max(0, o - d), this.thumbXEl.style.width = `${d.toFixed(1)}px`, this.syncXVisuals(t.scrollLeft);
      } else
        this.thumbXTravel = 0;
    } else
      this.maxScrollX = 0;
    this.type === "always" && (this.railYEl && (this.railYEl.style.opacity = "1"), this.railXEl && (this.railXEl.style.opacity = "1")), this.paintHud();
  }
  syncYVisuals(t) {
    const i = this.maxScrollY > 0 ? Math.max(0, Math.min(1, t / this.maxScrollY)) : 0;
    this.thumbYOffset = i * this.thumbYTravel, this.paintThumbY(), this.fillYEl && (this.fillYEl.style.transform = `scaleY(${i.toFixed(4)})`), (this.activeAxis === "y" || this.orientation === "vertical") && this.updateHud(Math.round(i * 100), this.thumbYOffset + this.thumbYSize / 2 - 8);
  }
  syncXVisuals(t) {
    const i = this.maxScrollX > 0 ? Math.max(0, Math.min(1, t / this.maxScrollX)) : 0;
    this.thumbXOffset = i * this.thumbXTravel, this.paintThumbX(), this.fillXEl && (this.fillXEl.style.transform = `scaleX(${i.toFixed(4)})`), (this.activeAxis === "x" || this.orientation === "horizontal") && this.updateHud(Math.round(i * 100), this.thumbXOffset + this.thumbXSize / 2 - 15);
  }
  normalizeDelta(t, i, e) {
    return i === 1 ? t * 32 : i === 2 ? t * e : t;
  }
  pushRubberBand(t, i) {
    if (T()) return;
    const e = t === "y" ? this.overYSpring : this.overXSpring;
    if (!e) return;
    const r = -Math.sign(i) * Math.tanh(Math.abs(i) / 140) * 18 * 28;
    e.set(0, r), this.reveal(), this.revealHud();
  }
  reveal() {
    window.clearTimeout(this.hideTimer), this.opacitySpring?.set(1);
  }
  revealHud() {
    this.showProgress && (window.clearTimeout(this.hudTimer), this.hudSpring?.set(1), this.dragging || (this.hudTimer = window.setTimeout(() => {
      this.dragging || this.hudSpring?.set(0);
    }, 650)));
  }
  scheduleHide(t) {
    this.type === "always" || this.dragging || (window.clearTimeout(this.hideTimer), this.hideTimer = window.setTimeout(() => {
      this.type === "hover" && this.hovered || this.dragging || this.opacitySpring?.set(0);
    }, t));
  }
  render() {
    const t = this.orientation !== "horizontal", i = this.orientation !== "vertical";
    return c`
      <div
        class="viewport"
        part="viewport"
        tabindex="0"
        role="region"
        aria-label=${this.label || p}
        @scroll=${this.handleScroll}
      >
        <div class="content" part="content">
          <slot @slotchange=${this.scheduleMeasure}></slot>
        </div>
      </div>

      ${t ? c`
            <div class="edge edge-top" aria-hidden="true"></div>
            <div class="edge edge-bottom" aria-hidden="true"></div>
            <div
              class="rail"
              data-axis="y"
              part="scrollbar"
              aria-hidden="true"
              @pointerdown=${(e) => this.handleRailPointerDown("y", e)}
            >
              <span class="cap cap-start"></span>
              <span class="axis"><span class="axis-fill" data-axis="y"></span></span>
              <span class="cap cap-end"></span>
              <div
                class="thumb"
                data-axis="y"
                part="thumb"
                @pointerdown=${(e) => this.handleThumbPointerDown("y", e)}
                @pointermove=${this.handleThumbPointerMove}
                @pointerup=${this.handleThumbPointerUp}
                @pointercancel=${this.handleThumbPointerUp}
              >
                <span class="grip" aria-hidden="true">
                  <i class="tick"></i>
                  <i class="pip"></i>
                  <i class="tick"></i>
                </span>
              </div>
            </div>
          ` : p}

      ${i ? c`
            <div
              class="rail"
              data-axis="x"
              part="scrollbar"
              aria-hidden="true"
              @pointerdown=${(e) => this.handleRailPointerDown("x", e)}
            >
              <span class="cap cap-start"></span>
              <span class="axis"><span class="axis-fill" data-axis="x"></span></span>
              <span class="cap cap-end"></span>
              <div
                class="thumb"
                data-axis="x"
                part="thumb"
                @pointerdown=${(e) => this.handleThumbPointerDown("x", e)}
                @pointermove=${this.handleThumbPointerMove}
                @pointerup=${this.handleThumbPointerUp}
                @pointercancel=${this.handleThumbPointerUp}
              >
                <span class="grip" aria-hidden="true">
                  <i class="tick"></i>
                  <i class="pip"></i>
                  <i class="tick"></i>
                </span>
              </div>
            </div>
          ` : p}

      ${this.showProgress ? c`<div class="hud" part="hud" aria-hidden="true">0%</div>` : p}
    `;
  }
}
n([
  g({ type: String, reflect: !0 })
], h.prototype, "orientation");
n([
  g({ type: String, reflect: !0 })
], h.prototype, "type");
n([
  g({ type: Boolean, reflect: !0, attribute: "show-progress" })
], h.prototype, "showProgress");
n([
  g({ type: String })
], h.prototype, "label");
n([
  l(".viewport")
], h.prototype, "viewportEl");
n([
  l(".content")
], h.prototype, "contentEl");
n([
  l('.rail[data-axis="y"]')
], h.prototype, "railYEl");
n([
  l('.thumb[data-axis="y"]')
], h.prototype, "thumbYEl");
n([
  l('.axis-fill[data-axis="y"]')
], h.prototype, "fillYEl");
n([
  l('.rail[data-axis="x"]')
], h.prototype, "railXEl");
n([
  l('.thumb[data-axis="x"]')
], h.prototype, "thumbXEl");
n([
  l('.axis-fill[data-axis="x"]')
], h.prototype, "fillXEl");
n([
  l(".edge-top")
], h.prototype, "edgeTopEl");
n([
  l(".edge-bottom")
], h.prototype, "edgeBottomEl");
n([
  l(".hud")
], h.prototype, "hudEl");
export {
  h as TScrollArea
};
