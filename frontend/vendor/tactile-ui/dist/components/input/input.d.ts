import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
/**
 * `<t-input>` — Clean borderless-feel matte input field.
 *
 * Soft warm-tinted surface at rest (zero heavy gray box), lifting cleanly to
 * pure crisp surface with a refined ambient focus glow.
 */
export declare class TInput extends FormControlElement {
    value: string;
    type: 'text' | 'email' | 'password' | 'search' | 'number' | 'url';
    label: string;
    placeholder: string;
    hint: string;
    error: string;
    clearable: boolean;
    readonly: boolean;
    minlength?: number;
    maxlength?: number;
    private focused;
    private inputEl?;
    private defaultValue;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    protected updated(changed: PropertyValues): void;
    private syncFormState;
    formResetCallback(): void;
    focus(options?: FocusOptions): void;
    private handleInput;
    private handleChange;
    private handleClear;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-input': TInput;
    }
}
