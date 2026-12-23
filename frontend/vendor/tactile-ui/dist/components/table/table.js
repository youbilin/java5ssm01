import { LitElement as $, css as E, svg as m, html as h, nothing as v } from "lit";
import { property as l, query as f } from "lit/decorators.js";
import { SpringController as K } from "../../controllers/spring-controller.js";
import { matteScrollbarStyles as C } from "../../styles/primitives.js";
import { sharedStyles as B } from "../../styles/shared.js";
var H = Object.defineProperty, o = (u, t, e, a) => {
  for (var s = void 0, n = u.length - 1, c; n >= 0; n--)
    (c = u[n]) && (s = c(t, e, s) || s);
  return s && H(t, e, s), s;
};
class i extends $ {
  constructor() {
    super(...arguments), this.columns = [], this.data = [], this.rowKey = "id", this.selectable = !1, this.selectedKeys = [], this.stickyHeader = !1, this.maxHeight = "", this.striped = !1, this.compact = !1, this.sortKey = "", this.sortDir = "", this.emptyLabel = "No records found", this.selectionLabel = "{count} selected", this.clearLabel = "Clear", this.springs = new K(this), this.mounted = !1, this.lastHasSelection = !1, this.cachedSelectedCount = 0;
  }
  static {
    this.styles = [
      B,
      C,
      E`
      :host {
        display: block;
      }

      .frame {
        border-radius: var(--t-radius-lg);
        background-color: var(--t-bg-surface);
        box-shadow: var(--t-shadow-card);
        overflow: hidden;
      }

      .body {
        width: 100%;
        overflow: auto;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        font-size: var(--t-text-sm);
        color: var(--t-fg-primary);
      }

      thead {
        background-color: var(--t-bg-sidebar);
      }

      :host([sticky-header]) thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        background-color: var(--t-bg-sidebar);
        box-shadow: inset 0 -1px 0 var(--t-hairline);
      }

      th {
        padding: 9px 12px;
        text-align: left;
        font-size: var(--t-text-xs);
        font-weight: 600;
        color: var(--t-fg-secondary);
        white-space: nowrap;
        border-bottom: 1px solid var(--t-hairline);
        user-select: none;
      }

      :host([compact]) th {
        padding: 7px 10px;
      }

      td {
        padding: 10px 12px;
        border-bottom: 1px solid var(--t-divider);
        vertical-align: middle;
        transition:
          background-color 120ms var(--t-ease-out),
          box-shadow 140ms var(--t-ease-out);
      }

      :host([compact]) td {
        padding: 7px 10px;
      }

      tbody tr:last-child td {
        border-bottom: 0;
      }

      :host([striped]) tbody tr:nth-child(even) td {
        background-color: var(--t-bg-sidebar);
      }

      tbody tr:hover td {
        background-color: var(--t-bg-hover);
      }

      tbody tr[data-selected] td {
        background-color: color-mix(in oklch, var(--t-accent) 5.5%, var(--t-bg-surface));
      }

      tbody tr[data-selected]:hover td {
        background-color: color-mix(in oklch, var(--t-accent) 8.5%, var(--t-bg-surface));
      }

      tbody tr[data-selected] td:first-child {
        box-shadow: inset 2.5px 0 0 var(--t-accent);
      }

      .mono {
        font-family: var(--t-font-mono);
        font-size: var(--t-text-xs);
        font-variant-numeric: tabular-nums;
      }

      /* Tactile pill sort header button */
      .sort-btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 7px;
        margin: -3px -7px;
        border: 0;
        border-radius: var(--t-radius-xs);
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
        transition:
          background-color 130ms var(--t-ease-out),
          color 130ms var(--t-ease-out),
          box-shadow 130ms var(--t-ease-out);
      }

      .sort-btn:hover {
        background-color: var(--t-bg-hover);
        color: var(--t-fg-primary);
      }

      .sort-btn[data-active] {
        background-color: var(--t-bg-sunken);
        box-shadow: inset 0 0 0 1px var(--t-hairline);
        color: var(--t-fg-primary);
      }

      .sort-btn:focus-visible {
        outline: none;
        box-shadow: var(--t-focus-ring);
      }

      .sort-glyph {
        display: inline-grid;
        place-items: center;
        color: var(--t-fg-muted);
      }

      .sort-glyph path {
        opacity: 0.42;
        transition:
          opacity 140ms var(--t-ease-out),
          stroke 140ms var(--t-ease-out);
      }

      .sort-glyph[data-dir='asc'] .chev-up,
      .sort-glyph[data-dir='desc'] .chev-down {
        opacity: 1;
        stroke: var(--t-accent);
      }

      .sort-glyph[data-dir='asc'] .chev-down,
      .sort-glyph[data-dir='desc'] .chev-up {
        opacity: 0.22;
      }

      .check-col {
        width: 40px;
        padding-right: 4px !important;
      }

      /* Bespoke matte architectural checkbox button */
      .chk-btn {
        appearance: none;
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 16px;
        height: 16px;
        padding: 0;
        margin: 0;
        border: 0;
        border-radius: 4px;
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-accent-fg);
        cursor: pointer;
        outline: none;
        vertical-align: middle;
        transition:
          background-color 140ms var(--t-ease-out),
          box-shadow 140ms var(--t-ease-out),
          transform 180ms cubic-bezier(0.34, 1.45, 0.64, 1);
      }

      .chk-btn::after {
        content: '';
        position: absolute;
        inset: -6px;
      }

      .chk-btn:hover {
        background-color: var(--t-btn-sec-bg-hover);
      }

      .chk-btn:active {
        transform: scale3d(0.9, 0.9, 1);
        background-color: var(--t-btn-sec-bg-active);
        box-shadow: var(--t-shadow-control-down);
      }

      .chk-btn[data-state='checked'],
      .chk-btn[data-state='indeterminate'] {
        background-color: var(--t-btn-pri-bg);
        box-shadow: var(--t-btn-pri-shadow);
      }

      .chk-btn[data-state='checked']:hover,
      .chk-btn[data-state='indeterminate']:hover {
        background-color: var(--t-btn-pri-bg-hover);
      }

      .chk-btn:focus-visible {
        box-shadow: var(--t-focus-ring);
      }

      .chk-glyph {
        width: 11px;
        height: 11px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
        transform: scale3d(0.6, 0.6, 1);
        opacity: 0;
        transition:
          transform 190ms cubic-bezier(0.34, 1.45, 0.64, 1),
          opacity 120ms var(--t-ease-out);
      }

      .chk-btn[data-state='checked'] .chk-glyph,
      .chk-btn[data-state='indeterminate'] .chk-glyph {
        transform: scale3d(1, 1, 1);
        opacity: 1;
      }

      /* 480Hz spring-animated selection bar */
      .sel-wrap {
        overflow: hidden;
        height: 0;
        opacity: 0;
        will-change: height, opacity;
      }

      .sel-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 38px;
        padding: 6px 12px;
        border-top: 1px solid var(--t-divider);
        background-color: var(--t-bg-sidebar);
        font-size: var(--t-text-xs);
        color: var(--t-fg-secondary);
        font-variant-numeric: tabular-nums;
      }

      .sel-info {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .sel-pill {
        display: inline-grid;
        place-items: center;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: 99px;
        background-color: var(--t-accent);
        color: var(--t-accent-fg);
        font-family: var(--t-font-mono);
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1;
      }

      .sel-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .clear-sel {
        appearance: none;
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 9px;
        border: 0;
        border-radius: var(--t-radius-xs);
        background-color: var(--t-btn-sec-bg);
        box-shadow: var(--t-shadow-control);
        color: var(--t-fg-primary);
        font: 500 11.5px/1 var(--t-font-sans);
        cursor: pointer;
        transition:
          background-color 120ms var(--t-ease-out),
          transform 100ms var(--t-ease-out);
      }

      .clear-sel:hover {
        background-color: var(--t-btn-sec-bg-hover);
      }

      .clear-sel:active {
        transform: scale3d(0.95, 0.95, 1);
        box-shadow: var(--t-shadow-control-down);
      }

      .clear-sel:focus-visible {
        outline: none;
        box-shadow: var(--t-focus-ring);
      }

      .empty-cell {
        padding: 28px 16px;
        text-align: center;
        font-size: var(--t-text-xs);
        color: var(--t-fg-muted);
      }
    `
    ];
  }
  getRowId(t, e) {
    const a = t[this.rowKey];
    return a != null ? String(a) : String(e);
  }
  getSortedRows() {
    if (!this.sortKey || !this.sortDir) return this.data;
    const t = this.sortKey, e = this.sortDir === "asc" ? 1 : -1;
    return [...this.data].sort((a, s) => {
      const n = a[t], c = s[t];
      return n === c ? 0 : n == null ? 1 : c == null ? -1 : typeof n == "number" && typeof c == "number" ? (n - c) * e : String(n).localeCompare(String(c), void 0, { numeric: !0 }) * e;
    });
  }
  toggleSort(t) {
    let e = "asc";
    this.sortKey === t && (e = this.sortDir === "asc" ? "desc" : this.sortDir === "desc" ? "" : "asc"), this.sortKey = e ? t : "", this.sortDir = e, this.dispatchEvent(
      new CustomEvent("t-sort", {
        detail: { key: this.sortKey, direction: this.sortDir },
        bubbles: !0,
        composed: !0
      })
    );
  }
  emitSelection(t) {
    this.selectedKeys = t, this.dispatchEvent(
      new CustomEvent("t-select", {
        detail: { selectedKeys: [...t] },
        bubbles: !0,
        composed: !0
      })
    );
  }
  applySelBar(t) {
    const e = this.selWrapEl;
    if (!e) return;
    const a = this.selBarEl?.offsetHeight || 38, s = Math.max(0, t);
    e.style.height = `${(a * s).toFixed(2)}px`, e.style.opacity = String(Math.min(1, s * 1.25)), e.style.pointerEvents = s > 0.2 ? "auto" : "none";
  }
  firstUpdated() {
    const t = this.selectable && this.selectedKeys.length > 0;
    this.lastHasSelection = t, this.selBarSpring = this.springs.create(
      t ? 1 : 0,
      "snappy",
      (e) => this.applySelBar(e),
      () => {
        this.selWrapEl && (this.lastHasSelection ? (this.selWrapEl.style.height = "auto", this.selWrapEl.style.opacity = "1", this.selWrapEl.style.pointerEvents = "auto") : (this.selWrapEl.style.height = "0px", this.selWrapEl.style.opacity = "0", this.selWrapEl.style.pointerEvents = "none"));
      }
    ), this.selBarSpring.setParams({ stiffness: 460, damping: 36, mass: 1, precision: 4e-3 }), this.selBarSpring.jump(t ? 1 : 0), t && this.selWrapEl && (this.selWrapEl.style.height = "auto", this.selWrapEl.style.opacity = "1", this.selWrapEl.style.pointerEvents = "auto"), this.mounted = !0;
  }
  updated(t) {
    if (this.selectable && this.selectedKeys.length > 0 && (this.cachedSelectedCount = this.selectedKeys.length), this.mounted && (t.has("selectedKeys") || t.has("selectable"))) {
      const e = this.selectable && this.selectedKeys.length > 0;
      if (e !== this.lastHasSelection && this.selBarSpring) {
        if (this.lastHasSelection = e, e && this.selWrapEl) {
          const a = this.selBarEl?.offsetHeight || 38;
          this.selWrapEl.style.height = `${Math.max(0, this.selBarSpring.value * a).toFixed(2)}px`;
        } else if (!e && this.selWrapEl) {
          const a = this.selBarEl?.offsetHeight || 38;
          this.selWrapEl.style.height = `${a}px`;
        }
        this.selBarSpring.set(e ? 1 : 0);
      }
    }
  }
  renderCheckbox(t, e, a) {
    return h`
      <button
        type="button"
        class="chk-btn"
        role="checkbox"
        aria-label=${e}
        aria-checked=${t === "indeterminate" ? "mixed" : t === "checked" ? "true" : "false"}
        data-state=${t}
        @click=${(n) => {
      n.stopPropagation(), a();
    }}
      >
        <svg class="chk-glyph" viewBox="0 0 12 12" aria-hidden="true">
          ${t === "indeterminate" ? m`<line x1="2.6" y1="6" x2="9.4" y2="6" />` : m`<path d="M2.4 6.2L4.9 8.7L9.6 3.5" />`}
        </svg>
      </button>
    `;
  }
  render() {
    const t = this.getSortedRows(), e = new Set(this.selectedKeys), a = t.map((r, p) => this.getRowId(r, p)), s = a.filter((r) => e.has(r)).length, n = s > 0 ? s : this.cachedSelectedCount, c = t.length > 0 && s === t.length, x = s > 0 && s < t.length, k = c ? "checked" : x ? "indeterminate" : "unchecked", w = this.columns.length + (this.selectable ? 1 : 0);
    return h`
      <div class="frame" part="base">
        <div
          class="body"
          part="scroll"
          style=${this.maxHeight ? `max-height: ${this.maxHeight}` : ""}
        >
          <table>
            <thead>
              <tr>
                ${this.selectable ? h`
                      <th class="check-col">
                        ${this.renderCheckbox(
      k,
      "Select all rows",
      () => this.emitSelection(c ? [] : [...a])
    )}
                      </th>
                    ` : v}
                ${this.columns.map((r) => {
      const p = this.sortKey === r.key ? this.sortDir : "", b = r.align ? `text-align: ${r.align};` : "", g = r.width ? `width: ${r.width};` : "";
      return h`
                    <th style=${`${g}${b}`}>
                      ${r.sortable ? h`
                            <button
                              type="button"
                              class="sort-btn"
                              ?data-active=${!!p}
                              @click=${() => this.toggleSort(r.key)}
                            >
                              <span>${r.label}</span>
                              <span class="sort-glyph" data-dir=${p} aria-hidden="true">
                                <svg
                                  width="9"
                                  height="11"
                                  viewBox="0 0 9 11"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="1.5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                >
                                  <path class="chev-up" d="M2 3.8L4.5 1.3L7 3.8" />
                                  <path class="chev-down" d="M2 6.7L4.5 9.2L7 6.7" />
                                </svg>
                              </span>
                            </button>
                          ` : r.label}
                    </th>
                  `;
    })}
              </tr>
            </thead>
            <tbody>
              ${t.length === 0 ? h`
                    <tr>
                      <td class="empty-cell" colspan=${w}>
                        <slot name="empty">${this.emptyLabel}</slot>
                      </td>
                    </tr>
                  ` : t.map((r, p) => {
      const b = this.getRowId(r, p), g = e.has(b);
      return h`
                      <tr
                        ?data-selected=${g}
                        @click=${() => {
        this.dispatchEvent(
          new CustomEvent("t-row-click", {
            detail: { key: b, row: r, index: p },
            bubbles: !0,
            composed: !0
          })
        );
      }}
                      >
                        ${this.selectable ? h`
                              <td class="check-col">
                                ${this.renderCheckbox(
        g ? "checked" : "unchecked",
        `Select row ${b}`,
        () => {
          const d = new Set(this.selectedKeys);
          g ? d.delete(b) : d.add(b), this.emitSelection(Array.from(d));
        }
      )}
                              </td>
                            ` : v}
                        ${this.columns.map((d) => {
        const y = r[d.key], S = d.render ? d.render(y, r, p) : y == null ? "" : String(y);
        return h`
                            <td
                              class=${d.mono ? "mono" : ""}
                              style=${d.align ? `text-align: ${d.align}` : ""}
                            >
                              ${S}
                            </td>
                          `;
      })}
                      </tr>
                    `;
    })}
            </tbody>
          </table>
        </div>
        ${this.selectable ? h`
              <div class="sel-wrap" aria-hidden=${s === 0 ? "true" : "false"}>
                <div class="sel-bar" part="selection-bar">
                  <div class="sel-info">
                    <span class="sel-pill">${n}</span>
                    <span>${this.selectionLabel.replace("{count}", String(n))}</span>
                  </div>
                  <div class="sel-actions">
                    <slot name="selection-actions"></slot>
                    <button
                      type="button"
                      class="clear-sel"
                      @click=${() => this.emitSelection([])}
                    >
                      ${this.clearLabel}
                    </button>
                  </div>
                </div>
              </div>
            ` : v}
      </div>
    `;
  }
}
o([
  l({ attribute: !1 })
], i.prototype, "columns");
o([
  l({ attribute: !1 })
], i.prototype, "data");
o([
  l({ type: String, attribute: "row-key" })
], i.prototype, "rowKey");
o([
  l({ type: Boolean, reflect: !0 })
], i.prototype, "selectable");
o([
  l({ attribute: !1 })
], i.prototype, "selectedKeys");
o([
  l({ type: Boolean, attribute: "sticky-header", reflect: !0 })
], i.prototype, "stickyHeader");
o([
  l({ type: String, attribute: "max-height" })
], i.prototype, "maxHeight");
o([
  l({ type: Boolean, reflect: !0 })
], i.prototype, "striped");
o([
  l({ type: Boolean, reflect: !0 })
], i.prototype, "compact");
o([
  l({ type: String, attribute: "sort-key" })
], i.prototype, "sortKey");
o([
  l({ type: String, attribute: "sort-dir" })
], i.prototype, "sortDir");
o([
  l({ type: String, attribute: "empty-label" })
], i.prototype, "emptyLabel");
o([
  l({ type: String, attribute: "selection-label" })
], i.prototype, "selectionLabel");
o([
  l({ type: String, attribute: "clear-label" })
], i.prototype, "clearLabel");
o([
  f(".sel-wrap")
], i.prototype, "selWrapEl");
o([
  f(".sel-bar")
], i.prototype, "selBarEl");
export {
  i as TTable
};
