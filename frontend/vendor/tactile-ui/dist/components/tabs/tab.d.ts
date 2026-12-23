import { LitElement } from 'lit';
/**
 * `<t-tab>` — Individual tab trigger inside `<t-tabs>`.
 */
export declare class TTab extends LitElement {
    value: string;
    selected: boolean;
    disabled: boolean;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    protected updated(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tab': TTab;
    }
}
