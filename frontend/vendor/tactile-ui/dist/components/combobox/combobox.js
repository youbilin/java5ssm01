import { css as S, nothing as d, html as h } from "lit";
import { property as n, state as u, query as g } from "lit/decorators.js";
import { DismissableController as k } from "../../controllers/dismissable.js";
import { SpringController as w } from "../../controllers/spring-controller.js";
import { positionFloating as E, autoUpdateFloating as O } from "../../primitives/floating.js";
import { applyPanelSpringFrame as C, HIGHLIGHT_GLIDE_SPRING as y, floatingOriginForSide as $, PANEL_OPEN_SPRING as P, PANEL_CLOSE_SPRING as I } from "../../primitives/floating-panel.js";
import { FormControlElement as T } from "../../primitives/form-control.js";
import { fieldStyles as V, popoverPanelStyles as q, matteScrollbarStyles as A } from "../../styles/primitives.js";
import { sharedStyles as F } from "../../styles/shared.js";
var L = Object.defineProperty, l = (v, t, e, i) => {
  for (var s = void 0, r = v.length - 1, o; r >= 0; r--)
    (o = v[r]) && (s = o(t, e, s) || s);
  return s && L(t, e, s), s;
};
class a extends T {
  constructor() {
    super(), this.value = "", this.values = [], this.multiple = !1, this.label = "", this.hint = "", this.error = "", this.placeholder = "Search or select...", this.emptyLabel = "No matching options", this.clearable = !1, this.size = "md", this.open = !1, this.queryText = "", this.activeIndex = -1, this.hasMatches = !0, this.focused = !1, this.springs = new w(this), this.currentSide = "bottom", this.hlVisible = !1, this.initialValue = "", this.initialValues = [], this.handleClear = (t) => {
      t.stopPropagation(), !this.disabled && (this.value = "", this.values = [], this.queryText = "", this.applyFilter(""), this.syncOptions(), this.emitChange(), this.inputEl?.focus({ preventScroll: !0 }));
    }, this.handleInput = (t) => {
      const e = t.target.value;
      this.queryText = e, this.open || (this.open = !0), this.applyFilter(e);
    }, this.handleKeyDown = (t) => {
      if (this.disabled) return;
      const e = this.getVisibleEnabledOptions();
      switch (t.key) {
        case "ArrowDown":
          t.preventDefault(), this.open ? e.length > 0 && this.setActiveIndex((this.activeIndex + 1) % e.length, !0, !0) : this.open = !0;
          break;
        case "ArrowUp":
          t.preventDefault(), this.open ? e.length > 0 && this.setActiveIndex(
            (this.activeIndex - 1 + e.length) % e.length,
            !0,
            !0
          ) : this.open = !0;
          break;
        case "Enter": {
          if (this.open) {
            const i = e[this.activeIndex];
            i && (t.preventDefault(), this.selectOption(i));
          }
          break;
        }
        case "Escape":
          this.open && (t.preventDefault(), this.open = !1);
          break;
        case "Backspace":
          this.multiple && !this.queryText && this.values.length > 0 && (this.values = this.values.slice(0, -1), this.syncOptions(), this.emitChange());
          break;
      }
    }, this.handleControlClick = () => {
      this.disabled || (this.inputEl?.focus({ preventScroll: !0 }), this.open || (this.open = !0));
    }, this.handlePanelPointerMove = (t) => {
      const e = t.composedPath().find((s) => s instanceof HTMLElement && s.tagName === "T-OPTION");
      if (!e || e.hidden || e.disabled) return;
      const i = this.getVisibleEnabledOptions().indexOf(e);
      i !== -1 && i !== this.activeIndex && this.setActiveIndex(i, !0, !1);
    }, this.handlePanelClick = (t) => {
      const e = t.composedPath().find((i) => i instanceof HTMLElement && i.tagName === "T-OPTION");
      e && !e.hidden && this.selectOption(e);
    }, new k(this, {
      isOpen: () => this.open,
      onDismiss: () => {
        this.open = !1;
      },
      getBoundary: () => this
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.initialValue = this.value, this.initialValues = [...this.values];
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanupFloating?.(), this.cleanupFloating = void 0;
  }
  formResetCallback() {
    this.value = this.initialValue, this.values = [...this.initialValues], this.queryText = "", this.open = !1, this.syncOptions();
  }
  static {
    this.styles = [
      F,
      V,
      q,
      A,
      S`
      :host {
        display: block;
      }

      .control {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 6px;
        min-height: var(--t-control-h-md);
        padding: 4px 8px 4px 10px;
        border-radius: var(--t-radius-md);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        cursor: text;
        transition:
          box-shadow 130ms var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out);
      }

      :host([size='sm']) .control {
        min-height: var(--t-control-h-sm);
        padding: 2px 6px 2px 8px;
      }

      :host([size='lg']) .control {
        min-height: var(--t-control-h-lg);
        padding: 5px 10px 5px 12px;
      }

      .control:hover:not([data-disabled]):not([data-focused]):not([data-open]):not([data-invalid]) {
        box-shadow: var(--t-shadow-control-hover);
      }

      .control[data-focused],
      .control[data-open] {
        box-shadow: var(--t-shadow-field-focus);
      }

      .control[data-invalid] {
        box-shadow: inset 0 0 0 1px var(--t-danger);
      }

      .control[data-invalid][data-focused] {
        box-shadow: var(--t-shadow-field-invalid-focus);
      }

      .control[data-disabled] {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .chip {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        height: 22px;
        padding: 0 4px 0 7px;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline-control);
        font-size: var(--t-text-xs);
        font-weight: 500;
        color: var(--t-fg-primary);
        max-width: 160px;
      }

      .chip-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .chip-x {
        appearance: none;
        display: inline-grid;
        place-items: center;
        width: 15px;
        height: 15px;
        padding: 0;
        border: 0;
        border-radius: 3px;
        background: transparent;
        color: var(--t-fg-muted);
        cursor: pointer;
        flex-shrink: 0;
      }

      .chip-x:hover {
        background-color: var(--t-bg-sunken-hover);
        color: var(--t-fg-primary);
      }

      input {
        flex: 1;
        min-width: 72px;
        height: 22px;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--t-fg-primary);
        font-family: var(--t-font-sans);
        font-size: var(--t-text-sm);
        outline: none;
      }

      input::placeholder {
        color: var(--t-fg-muted);
      }

      .actions {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        margin-left: auto;
        flex-shrink: 0;
      }

      .icon-btn {
        appearance: none;
        width: 20px;
        height: 20px;
        padding: 0;
        border: 0;
        border-radius: var(--t-radius-xs);
        background: transparent;
        color: var(--t-fg-muted);
        display: inline-grid;
        place-items: center;
        cursor: pointer;
        transition:
          color var(--t-dur-fast) var(--t-ease-out),
          background-color var(--t-dur-fast) var(--t-ease-out);
      }

      .icon-btn:hover {
        background-color: var(--t-bg-sunken);
        color: var(--t-fg-primary);
      }

      .chev {
        width: 13px;
        height: 13px;
        transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .control[data-open] .chev {
        transform: rotate(180deg);
      }

      .panel[popover] {
        padding: 4px;
        max-height: min(260px, calc(100dvh - 16px));
        overflow-y: auto;
      }

      .highlight {
        position: absolute;
        top: 0;
        left: 4px;
        right: 4px;
        z-index: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-bg-hover);
        pointer-events: none;
        opacity: 0;
        will-change: transform, height, opacity;
        transition: opacity 110ms var(--t-ease-out);
      }

      .empty {
        padding: 18px 12px;
        text-align: center;
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
      }

      ::slotted(t-option[hidden]) {
        display: none;
      }
    `
    ];
  }
  getOptions() {
    return Array.from(this.children).filter(
      (t) => t.tagName === "T-OPTION"
    );
  }
  getVisibleEnabledOptions() {
    return this.getOptions().filter(
      (t) => !t.hidden && !t.disabled && !t.hasAttribute("disabled")
    );
  }
  getSelectedOptions() {
    const t = this.getOptions();
    if (this.multiple) {
      const e = new Set(this.values);
      return t.filter((i) => e.has(i.value));
    }
    return t.filter((e) => e.value === this.value);
  }
  firstUpdated() {
    this.panelSpring = this.springs.create(
      0,
      "snappy",
      (e) => {
        this.panelEl && C(this.panelEl, e, this.currentSide);
      },
      () => {
        !this.open && this.panelEl?.matches(":popover-open") && (this.panelEl.removeAttribute("data-closing"), this.panelEl.hidePopover(), this.cleanupFloating?.(), this.cleanupFloating = void 0, this.hlVisible = !1, this.highlightEl && (this.highlightEl.style.opacity = "0"));
      }
    );
    const t = () => {
      const e = this.highlightEl;
      !e || !this.hlYSpring || !this.hlHSpring || (e.style.transform = `translate3d(0, ${this.hlYSpring.value.toFixed(2)}px, 0)`, e.style.height = `${Math.max(0, this.hlHSpring.value).toFixed(2)}px`);
    };
    this.hlYSpring = this.springs.create(0, "glide", t), this.hlHSpring = this.springs.create(0, "glide", t), this.hlYSpring.setParams(y), this.hlHSpring.setParams(y), this.syncOptions();
  }
  updated(t) {
    super.updated(t), (t.has("value") || t.has("values") || t.has("multiple") || t.has("error") || t.has("required") || t.has("disabled")) && this.syncOptions(), t.has("open") && this.syncPopover();
  }
  syncOptions() {
    const t = this.getOptions(), e = this.multiple ? new Set(this.values) : new Set(this.value ? [this.value] : []);
    for (const r of t)
      r.selected = e.has(r.value);
    const i = this.multiple ? this.values.join(",") : this.value, s = this.multiple ? this.values.length === 0 : !this.value;
    this.syncValidity({
      formValue: i || null,
      isEmpty: s,
      error: this.error,
      anchor: this.inputEl
    });
  }
  applyFilter(t, e) {
    const i = t.trim().toLowerCase();
    let s = 0;
    for (const o of this.getOptions()) {
      const c = `${o.displayLabel} ${o.value}`.toLowerCase(), p = !i || c.includes(i);
      o.hidden = !p, p && (s += 1);
    }
    this.hasMatches = s > 0;
    const r = this.getVisibleEnabledOptions();
    if (r.length > 0 && this.open) {
      const o = e ? r.indexOf(e) : -1;
      this.setActiveIndex(o >= 0 ? o : 0, o < 0 && this.hlVisible, !1);
    } else
      this.setActiveIndex(-1, !1, !1);
  }
  positionPanel() {
    if (!this.controlEl || !this.panelEl) return;
    const t = E(this.controlEl, this.panelEl, {
      placement: "bottom-start",
      offset: 5,
      matchWidth: !0
    });
    this.currentSide = t.side, this.panelEl.style.transformOrigin = $(t.side);
  }
  syncPopover() {
    const t = this.panelEl;
    !t || !this.panelSpring || (this.open && !this.disabled ? (this.applyFilter(this.queryText), t.removeAttribute("data-closing"), t.matches(":popover-open") || (t.showPopover(), this.panelSpring.jump(0)), this.positionPanel(), !this.cleanupFloating && this.controlEl && (this.cleanupFloating = O(this.controlEl, t, () => {
      this.positionPanel();
    })), this.panelSpring.setParams(P), this.panelSpring.set(1), this.panelSpring.step(1 / 120), requestAnimationFrame(() => {
      const e = this.getVisibleEnabledOptions();
      if (e.length > 0) {
        const i = e.findIndex((s) => s.selected);
        this.setActiveIndex(i >= 0 ? i : 0, !1, i >= 0);
      }
    })) : (this.multiple || (this.queryText = ""), this.applyFilter(""), t.matches(":popover-open") && (t.setAttribute("data-closing", ""), this.panelSpring.setParams(I), this.panelSpring.set(0), this.panelSpring.step(1 / 120))));
  }
  setActiveIndex(t, e, i = !0) {
    const s = this.getOptions(), o = this.getVisibleEnabledOptions()[t];
    this.activeIndex = o ? t : -1;
    for (const m of s)
      m.active = m === o;
    const c = this.panelEl, p = this.highlightEl;
    if (!o || !c || !p || !this.hlYSpring || !this.hlHSpring) {
      this.hlVisible = !1, p && (p.style.opacity = "0");
      return;
    }
    i && o.scrollIntoView({ block: "nearest" });
    const x = c.getBoundingClientRect(), f = o.getBoundingClientRect(), b = f.top - x.top + c.scrollTop;
    e && this.hlVisible ? (this.hlYSpring.set(b), this.hlHSpring.set(f.height)) : (this.hlYSpring.jump(b), this.hlHSpring.jump(f.height), this.hlVisible = !0), p.style.opacity = "1";
  }
  emitChange() {
    const e = this.getSelectedOptions().map((i) => i.displayLabel);
    this.dispatchEvent(
      new CustomEvent("t-change", {
        detail: {
          value: this.multiple ? this.values[0] ?? "" : this.value,
          values: this.multiple ? [...this.values] : this.value ? [this.value] : [],
          label: e[0] ?? "",
          labels: e
        },
        bubbles: !0,
        composed: !0
      })
    );
  }
  selectOption(t) {
    if (!(t.disabled || t.hasAttribute("disabled")))
      if (this.multiple) {
        const e = new Set(this.values);
        e.has(t.value) ? e.delete(t.value) : e.add(t.value), this.values = Array.from(e);
        const i = !!this.queryText;
        if (this.queryText = "", i)
          this.applyFilter("", t);
        else {
          const s = this.getVisibleEnabledOptions().indexOf(t);
          s >= 0 && this.setActiveIndex(s, !1, !1);
        }
        this.syncOptions(), this.emitChange(), this.inputEl?.focus({ preventScroll: !0 });
      } else
        this.value = t.value, this.queryText = "", this.open = !1, this.syncOptions(), this.emitChange();
  }
  removeChip(t, e) {
    e.stopPropagation(), !this.disabled && (this.values = this.values.filter((i) => i !== t), this.syncOptions(), this.emitChange(), this.inputEl?.focus({ preventScroll: !0 }));
  }
  getDisplayInputValue() {
    return this.open || this.multiple ? this.queryText : this.getOptions().find((e) => e.value === this.value)?.displayLabel ?? this.queryText;
  }
  render() {
    const t = this.multiple ? this.getSelectedOptions() : [], e = this.clearable && !this.disabled && (this.multiple ? this.values.length > 0 : !!(this.value || this.queryText));
    return h`
      <div class="field">
        ${this.label ? h`
              <label class="label" @click=${this.handleControlClick}>
                ${this.label}
                ${this.required ? h`<span class="req">*</span>` : d}
              </label>
            ` : d}

        <div
          class="control"
          part="control"
          ?data-focused=${this.focused}
          ?data-open=${this.open}
          ?data-invalid=${!!this.error}
          ?data-disabled=${this.disabled}
          @click=${this.handleControlClick}
        >
          ${t.map(
      (i) => h`
              <span class="chip" part="chip">
                <span class="chip-text">${i.displayLabel}</span>
                <button
                  type="button"
                  class="chip-x"
                  aria-label="Remove ${i.displayLabel}"
                  @click=${(s) => this.removeChip(i.value, s)}
                >
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                    <path d="M3 3l6 6M9 3l-6 6" />
                  </svg>
                </button>
              </span>
            `
    )}
          <input
            type="text"
            part="input"
            role="combobox"
            autocomplete="off"
            spellcheck="false"
            aria-expanded=${this.open ? "true" : "false"}
            aria-haspopup="listbox"
            ?disabled=${this.disabled}
            .value=${this.getDisplayInputValue()}
            placeholder=${t.length > 0 ? "" : this.placeholder}
            @focus=${() => {
      this.focused = !0;
    }}
            @blur=${() => {
      this.focused = !1;
    }}
            @input=${this.handleInput}
            @keydown=${this.handleKeyDown}
          />
          <span class="actions">
            ${e ? h`
                  <button
                    type="button"
                    class="icon-btn"
                    aria-label="Clear selection"
                    @click=${this.handleClear}
                  >
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                      <path d="M3 3l6 6M9 3l-6 6" />
                    </svg>
                  </button>
                ` : d}
            <button
              type="button"
              class="icon-btn"
              tabindex="-1"
              aria-label="Toggle options"
              @click=${(i) => {
      i.stopPropagation(), this.disabled || (this.open = !this.open, this.inputEl?.focus({ preventScroll: !0 }));
    }}
            >
              <svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.2 6.2L8 10l3.8-3.8" />
              </svg>
            </button>
          </span>
        </div>

        <div
          class="panel"
          part="panel"
          popover="manual"
          role="listbox"
          aria-multiselectable=${this.multiple ? "true" : "false"}
          @pointermove=${this.handlePanelPointerMove}
          @click=${this.handlePanelClick}
        >
          <div class="highlight" aria-hidden="true"></div>
          <slot @slotchange=${() => this.syncOptions()}></slot>
          ${this.hasMatches ? d : h`<div class="empty">${this.emptyLabel}</div>`}
        </div>

        ${this.error ? h`<div class="meta error">${this.error}</div>` : this.hint ? h`<div class="meta">${this.hint}</div>` : d}
      </div>
    `;
  }
}
l([
  n({ type: String })
], a.prototype, "value");
l([
  n({ attribute: !1 })
], a.prototype, "values");
l([
  n({ type: Boolean, reflect: !0 })
], a.prototype, "multiple");
l([
  n({ type: String })
], a.prototype, "label");
l([
  n({ type: String })
], a.prototype, "hint");
l([
  n({ type: String })
], a.prototype, "error");
l([
  n({ type: String })
], a.prototype, "placeholder");
l([
  n({ type: String, attribute: "empty-label" })
], a.prototype, "emptyLabel");
l([
  n({ type: Boolean, reflect: !0 })
], a.prototype, "clearable");
l([
  n({ type: String, reflect: !0 })
], a.prototype, "size");
l([
  n({ type: Boolean, reflect: !0 })
], a.prototype, "open");
l([
  u()
], a.prototype, "queryText");
l([
  u()
], a.prototype, "activeIndex");
l([
  u()
], a.prototype, "hasMatches");
l([
  u()
], a.prototype, "focused");
l([
  g(".control")
], a.prototype, "controlEl");
l([
  g("input")
], a.prototype, "inputEl");
l([
  g(".panel")
], a.prototype, "panelEl");
l([
  g(".highlight")
], a.prototype, "highlightEl");
export {
  a as TCombobox
};
