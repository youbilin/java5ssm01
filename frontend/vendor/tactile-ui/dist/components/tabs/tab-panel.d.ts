import { LitElement } from 'lit';
/**
 * `<t-tab-panel>` — Content panel paired by `value` with a `<t-tab>`.
 */
export declare class TTabPanel extends LitElement {
    value: string;
    active: boolean;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tab-panel': TTabPanel;
    }
}
