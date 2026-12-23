import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export interface TCheckboxChangeDetail {
    checked: boolean;
    indeterminate: boolean;
}
/**
 * `<t-checkbox>` — Clean matte checkbox with 480Hz volume-preserving elastic
 * squash-and-stretch rubber-band bounce and spring-drawn SVG stroke.
 */
export declare class TCheckbox extends FormControlElement {
    checked: boolean;
    indeterminate: boolean;
    value: string;
    private boxEl?;
    private checkEl?;
    private dashEl?;
    private readonly springs;
    private boxSpring?;
    private checkSpring?;
    private dashSpring?;
    private initialized;
    private pressed;
    private defaultChecked;
    private static readonly BOX_POP;
    private static readonly BOX_PRESS;
    private static readonly CHECK_SPRING;
    private static readonly DASH_SPRING;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    formResetCallback(): void;
    private handlePointerDown;
    private handlePointerRelease;
    private toggle;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-checkbox': TCheckbox;
    }
}
