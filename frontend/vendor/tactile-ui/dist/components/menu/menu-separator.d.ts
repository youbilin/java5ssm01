import { LitElement } from 'lit';
/**
 * `<t-menu-separator>` — Crisp 1px horizontal divider inside `<t-menu>`.
 */
export declare class TMenuSeparator extends LitElement {
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-menu-separator': TMenuSeparator;
    }
}
