import { LitElement } from 'lit';
/**
 * `<t-menu-item>` — Interactive action item inside `<t-menu>`.
 */
export declare class TMenuItem extends LitElement {
    value: string;
    shortcut: string;
    tone: 'default' | 'danger';
    disabled: boolean;
    active: boolean;
    connectedCallback(): void;
    protected updated(): void;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-menu-item': TMenuItem;
    }
}
