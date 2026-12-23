import { LitElement as m, css as f, html as c } from "lit";
import { property as l, state as u, query as b } from "lit/decorators.js";
import { SpringController as w } from "../../controllers/spring-controller.js";
import { sharedStyles as x } from "../../styles/shared.js";
var k = Object.defineProperty, i = (d, t, e, o) => {
  for (var a = void 0, r = d.length - 1, n; r >= 0; r--)
    (n = d[r]) && (a = n(t, e, a) || a);
  return a && k(t, e, a), a;
};
function p(d) {
  const t = d.getFullYear(), e = String(d.getMonth() + 1).padStart(2, "0"), o = String(d.getDate()).padStart(2, "0");
  return `${t}-${e}-${o}`;
}
function g(d) {
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d.trim());
  if (!t) return null;
  const e = new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3]));
  return Number.isNaN(e.getTime()) ? null : e;
}
class s extends m {
  constructor() {
    super(...arguments), this.mode = "single", this.value = "", this.rangeStart = "", this.rangeEnd = "", this.min = "", this.max = "", this.locale = "en-US", this.todayLabel = "Today", this.weekStartsOn = 1, this.viewYear = (/* @__PURE__ */ new Date()).getFullYear(), this.viewMonth = (/* @__PURE__ */ new Date()).getMonth(), this.hoverISO = "", this.springs = new w(this), this.hvVisible = !1, this.handleDaysPointerMove = (t) => {
      const e = t.target?.closest(".day");
      if (!e || e.disabled || !this.daysEl || !this.hoverCellEl || !this.hx || !this.hy)
        return;
      const o = e.dataset.iso ?? "";
      this.hoverISO = o;
      const a = this.daysEl.getBoundingClientRect(), r = e.getBoundingClientRect(), n = r.left - a.left, h = r.top - a.top;
      this.hoverCellEl.style.width = `${r.width}px`, this.hoverCellEl.style.height = `${r.height}px`, this.hvVisible ? (this.hx.set(n), this.hy.set(h)) : (this.hx.jump(n), this.hy.jump(h), this.hvVisible = !0), this.hoverCellEl.style.opacity = "1";
    }, this.handleDaysPointerLeave = () => {
      this.hoverISO = "", this.hvVisible = !1, this.hoverCellEl && (this.hoverCellEl.style.opacity = "0");
    };
  }
  connectedCallback() {
    super.connectedCallback();
    const t = g(this.mode === "range" ? this.rangeStart : this.value) ?? /* @__PURE__ */ new Date();
    this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth();
  }
  updated(t) {
    if (t.has("value") && this.mode === "single") {
      const e = g(this.value);
      e && (this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth());
    }
  }
  static {
    this.styles = [
      x,
      f`
      :host {
        display: inline-block;
        user-select: none;
      }

      .card {
        width: 296px;
        padding: 14px;
        border-radius: var(--t-radius-xl);
        background-color: var(--t-bg-elevated);
        box-shadow: var(--t-calendar-shadow, var(--t-shadow-card));
        color: var(--t-fg-primary);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }

      .month-label {
        font-size: 14px;
        font-weight: 600;
        letter-spacing: var(--t-tracking-tight);
        font-variant-numeric: tabular-nums;
        color: var(--t-fg-primary);
      }

      /* Paired precision prev/next rocker switch */
      .rocker {
        display: inline-flex;
        align-items: stretch;
        border-radius: var(--t-radius-sm);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        overflow: hidden;
      }

      .rocker-btn {
        appearance: none;
        width: 28px;
        height: 26px;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--t-fg-secondary);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color 120ms var(--t-ease-out),
          color 120ms var(--t-ease-out),
          transform 100ms var(--t-ease-out);
      }

      .rocker-btn + .rocker-btn {
        border-left: 1px solid var(--t-hairline);
      }

      .rocker-btn:hover {
        background-color: var(--t-btn-sec-bg-hover);
        color: var(--t-fg-primary);
      }

      .rocker-btn:active {
        background-color: var(--t-btn-sec-bg-active);
        transform: scale3d(0.92, 0.92, 1);
      }

      .rocker-btn:focus-visible {
        outline: none;
        box-shadow: inset 0 0 0 2px var(--t-accent);
      }

      .weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        padding-bottom: 6px;
        margin-bottom: 6px;
        border-bottom: 1px solid var(--t-divider);
      }

      .wd {
        height: 22px;
        display: grid;
        place-items: center;
        font-family: var(--t-font-mono);
        font-size: 11px;
        font-weight: 500;
        color: var(--t-fg-muted);
      }

      .days {
        position: relative;
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        row-gap: 3px;
      }

      .hover-cell {
        position: absolute;
        top: 0;
        left: 0;
        width: 38px;
        height: 36px;
        border-radius: 7px;
        background-color: var(--t-bg-hover);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        pointer-events: none;
        opacity: 0;
        will-change: transform, opacity;
        transition: opacity 110ms var(--t-ease-out);
      }

      .day {
        appearance: none;
        position: relative;
        z-index: 1;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--t-fg-primary);
        font-family: var(--t-font-sans);
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        outline: none;
        transition:
          color var(--t-dur-fast) var(--t-ease-out),
          background-color 120ms var(--t-ease-out);
      }

      .day[data-outside] {
        color: var(--t-fg-muted);
        opacity: 0.45;
      }

      .day:disabled {
        opacity: 0.28;
        cursor: not-allowed;
      }

      /* Refined range band with soft row-edge rounding */
      .day[data-in-range] {
        background-color: color-mix(in oklch, var(--t-accent) 9%, var(--t-bg-elevated));
        border-radius: 0;
      }

      .day[data-in-range][data-col='0'] {
        border-top-left-radius: 7px;
        border-bottom-left-radius: 7px;
      }

      .day[data-in-range][data-col='6'] {
        border-top-right-radius: 7px;
        border-bottom-right-radius: 7px;
      }

      .day[data-range-start] {
        border-top-left-radius: 7px;
        border-bottom-left-radius: 7px;
      }

      .day[data-range-end] {
        border-top-right-radius: 7px;
        border-bottom-right-radius: 7px;
      }

      .day[data-range-start][data-range-end] {
        border-radius: 7px;
      }

      .day[data-selected] {
        background-color: var(--t-btn-pri-bg);
        color: var(--t-accent-fg);
        box-shadow: var(--t-btn-pri-shadow);
        border-radius: 7px;
        z-index: 2;
      }

      .day[data-today]:not([data-selected])::after {
        content: '';
        position: absolute;
        bottom: 4px;
        left: 50%;
        width: 3.5px;
        height: 3.5px;
        margin-left: -1.75px;
        border-radius: 99px;
        background-color: var(--t-accent);
      }

      .day:focus-visible {
        box-shadow: var(--t-focus-ring);
        z-index: 3;
      }

      /* Clean footer bar with live selection summary & Today button */
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid var(--t-divider);
      }

      .summary {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-family: var(--t-font-mono);
        font-size: 11px;
        color: var(--t-fg-secondary);
        font-variant-numeric: tabular-nums;
      }

      .today-btn {
        appearance: none;
        flex-shrink: 0;
        height: 24px;
        padding: 0 9px;
        border: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-primary);
        font-family: var(--t-font-sans);
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background-color 120ms var(--t-ease-out),
          transform 100ms var(--t-ease-out);
      }

      .today-btn:hover {
        background-color: var(--t-btn-sec-bg-hover);
      }

      .today-btn:active {
        background-color: var(--t-btn-sec-bg-active);
        transform: scale3d(0.95, 0.95, 1);
      }

      .today-btn:focus-visible {
        outline: none;
        box-shadow: var(--t-focus-ring);
      }
    `
    ];
  }
  firstUpdated() {
    const t = () => {
      const e = this.hoverCellEl;
      !e || !this.hx || !this.hy || (e.style.transform = `translate3d(${this.hx.value.toFixed(2)}px, ${this.hy.value.toFixed(2)}px, 0)`);
    };
    this.hx = this.springs.create(0, "glide", t), this.hy = this.springs.create(0, "glide", t), this.hx.setParams({ stiffness: 560, damping: 38, mass: 1, precision: 0.1 }), this.hy.setParams({ stiffness: 560, damping: 38, mass: 1, precision: 0.1 });
  }
  getWeekdayLabels() {
    const t = new Date(2024, 0, 7 + this.weekStartsOn), e = new Intl.DateTimeFormat(this.locale, { weekday: "narrow" });
    return Array.from({ length: 7 }, (o, a) => {
      const r = new Date(t);
      return r.setDate(t.getDate() + a), e.format(r);
    });
  }
  getMonthTitle() {
    return new Intl.DateTimeFormat(this.locale, {
      year: "numeric",
      month: "long"
    }).format(new Date(this.viewYear, this.viewMonth, 1));
  }
  isDisabled(t) {
    return !!(this.min && t < this.min || this.max && t > this.max);
  }
  buildDays() {
    const e = (new Date(this.viewYear, this.viewMonth, 1).getDay() - this.weekStartsOn + 7) % 7, o = new Date(this.viewYear, this.viewMonth, 1 - e), a = [];
    for (let r = 0; r < 42; r++) {
      const n = new Date(o);
      n.setDate(o.getDate() + r), a.push({
        iso: p(n),
        day: n.getDate(),
        outside: n.getMonth() !== this.viewMonth
      });
    }
    return a;
  }
  stepMonth(t) {
    const e = new Date(this.viewYear, this.viewMonth + t, 1);
    this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth();
  }
  jumpToday() {
    const t = /* @__PURE__ */ new Date();
    this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth();
    const e = p(t);
    !this.isDisabled(e) && this.mode === "single" && this.selectISO(e);
  }
  emitChange() {
    this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: {
          value: this.value,
          rangeStart: this.rangeStart,
          rangeEnd: this.rangeEnd
        },
        bubbles: !0,
        composed: !0
      })
    );
  }
  selectISO(t) {
    if (this.isDisabled(t)) return;
    const e = g(t);
    e && e.getMonth() !== this.viewMonth && (this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth()), this.mode === "range" ? (!this.rangeStart || this.rangeStart && this.rangeEnd ? (this.rangeStart = t, this.rangeEnd = "") : t < this.rangeStart ? (this.rangeEnd = this.rangeStart, this.rangeStart = t) : this.rangeEnd = t, this.emitChange()) : (this.value = t, this.emitChange());
  }
  getSummaryText() {
    return this.mode === "range" ? this.rangeStart && this.rangeEnd ? `${this.rangeStart} → ${this.rangeEnd}` : this.rangeStart ? `${this.rangeStart} → …` : "—" : this.value || "—";
  }
  render() {
    const t = p(/* @__PURE__ */ new Date()), e = this.buildDays();
    let o = this.rangeStart, a = this.rangeEnd;
    return this.mode === "range" && o && !a && this.hoverISO && (this.hoverISO < o ? (a = o, o = this.hoverISO) : a = this.hoverISO), c`
      <div class="card" part="base" role="group" aria-label=${this.getMonthTitle()}>
        <div class="header" part="header">
          <span class="month-label">${this.getMonthTitle()}</span>
          <div class="rocker">
            <button
              type="button"
              class="rocker-btn"
              aria-label="Previous month"
              @click=${() => this.stepMonth(-1)}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10 3.5L5.5 8l4.5 4.5" />
              </svg>
            </button>
            <button
              type="button"
              class="rocker-btn"
              aria-label="Next month"
              @click=${() => this.stepMonth(1)}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 3.5L10.5 8 6 12.5" />
              </svg>
            </button>
          </div>
        </div>

        <div class="weekdays" aria-hidden="true">
          ${this.getWeekdayLabels().map((r) => c`<span class="wd">${r}</span>`)}
        </div>

        <div
          class="days"
          part="grid"
          @pointermove=${this.handleDaysPointerMove}
          @pointerleave=${this.handleDaysPointerLeave}
        >
          <div class="hover-cell" aria-hidden="true"></div>
          ${e.map((r, n) => {
      const h = this.isDisabled(r.iso), v = this.mode === "single" ? r.iso === this.value : r.iso === this.rangeStart || r.iso === this.rangeEnd, y = this.mode === "range" && !!(o && a && r.iso >= o && r.iso <= a);
      return c`
              <button
                type="button"
                class="day"
                data-iso=${r.iso}
                data-col=${String(n % 7)}
                ?disabled=${h}
                ?data-outside=${r.outside}
                ?data-today=${r.iso === t}
                ?data-selected=${v}
                ?data-in-range=${y}
                ?data-range-start=${this.mode === "range" && o === r.iso}
                ?data-range-end=${this.mode === "range" && a === r.iso}
                aria-label=${r.iso}
                aria-pressed=${v ? "true" : "false"}
                @click=${() => this.selectISO(r.iso)}
              >
                ${r.day}
              </button>
            `;
    })}
        </div>

        <div class="footer" part="footer">
          <span class="summary">${this.getSummaryText()}</span>
          <button type="button" class="today-btn" @click=${() => this.jumpToday()}>
            ${this.todayLabel}
          </button>
        </div>
      </div>
    `;
  }
}
i([
  l({ type: String, reflect: !0 })
], s.prototype, "mode");
i([
  l({ type: String })
], s.prototype, "value");
i([
  l({ type: String, attribute: "range-start" })
], s.prototype, "rangeStart");
i([
  l({ type: String, attribute: "range-end" })
], s.prototype, "rangeEnd");
i([
  l({ type: String })
], s.prototype, "min");
i([
  l({ type: String })
], s.prototype, "max");
i([
  l({ type: String })
], s.prototype, "locale");
i([
  l({ type: String, attribute: "today-label" })
], s.prototype, "todayLabel");
i([
  l({ type: Number, attribute: "week-starts-on" })
], s.prototype, "weekStartsOn");
i([
  u()
], s.prototype, "viewYear");
i([
  u()
], s.prototype, "viewMonth");
i([
  u()
], s.prototype, "hoverISO");
i([
  b(".days")
], s.prototype, "daysEl");
i([
  b(".hover-cell")
], s.prototype, "hoverCellEl");
export {
  s as TCalendar
};
