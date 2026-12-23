import { LitElement } from 'lit';
export type KbdSize = 'sm' | 'md';
/**
 * `<t-kbd>` — Sculpted machined keycap badge for keyboard shortcuts.
 */
export declare class TKbd extends LitElement {
    size: KbdSize;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-kbd': TKbd;
    }
}
