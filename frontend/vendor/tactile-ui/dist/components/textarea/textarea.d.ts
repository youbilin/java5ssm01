import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
/**
 * `<t-textarea>` — Form-associated multi-line input field matching `<t-input>`'s
 * crisp 1px architectural surface, soft ambient focus glow, optional auto-resize,
 * and tabular character counter.
 */
export declare class TTextarea extends FormControlElement {
    value: string;
    label: string;
    placeholder: string;
    hint: string;
    error: string;
    rows: number;
    maxRows: number;
    autoResize: boolean;
    readonly: boolean;
    maxlength?: number;
    showCount: boolean;
    resize: 'none' | 'vertical';
    private focused;
    private textareaEl?;
    private defaultValue;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncHeight;
    private syncFormState;
    formResetCallback(): void;
    focus(options?: FocusOptions): void;
    private handleInput;
    private handleChange;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-textarea': TTextarea;
    }
}
