import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export interface TRadioChangeDetail {
    value: string;
}
/**
 * `<t-radio-group>` — Form-associated WAI-ARIA radio group with roving tabindex
 * keyboard selection and `default` / `card` layout variants.
 */
export declare class TRadioGroup extends FormControlElement {
    value: string;
    label: string;
    orientation: 'vertical' | 'horizontal';
    variant: 'default' | 'card';
    private defaultValue;
    private readonly roving;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private getRadios;
    private readRadioValue;
    private syncRadios;
    private syncFormState;
    protected updated(changed: PropertyValues): void;
    formResetCallback(): void;
    private selectValue;
    private handleRadioSelect;
    private handleSpaceSelect;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-radio-group': TRadioGroup;
    }
}
