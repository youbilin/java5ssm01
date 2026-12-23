import { LitElement } from 'lit';
/**
 * `<t-option>` — Selectable option item inside `<t-select>`.
 */
export declare class TOption extends LitElement {
    value: string;
    label: string;
    disabled: boolean;
    selected: boolean;
    active: boolean;
    get displayLabel(): string;
    connectedCallback(): void;
    protected updated(): void;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-option': TOption;
    }
}
