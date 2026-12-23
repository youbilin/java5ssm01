import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export interface TNumberInputChangeDetail {
    value: number;
}
/**
 * `<t-number-input>` — Precision numeric stepper with crisp inline `−`/`+`,
 * hold-to-repeat acceleration, `Shift` 10× step, optional label drag-scrubbing,
 * ambient focus glow, and full `ElementInternals` form integration.
 */
export declare class TNumberInput extends FormControlElement {
    value: number;
    min: number;
    max: number;
    step: number;
    precision?: number;
    label: string;
    hint: string;
    error: string;
    unit: string;
    size: 'sm' | 'md' | 'lg';
    readonly: boolean;
    scrub: boolean;
    private focused;
    private draft;
    private inputEl?;
    private defaultValue;
    private holdDelayTimer?;
    private holdRepeatTimer?;
    private scrubStartX;
    private scrubStartValue;
    private scrubPointerId;
    private scrubChanged;
    connectedCallback(): void;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private getDecimals;
    private clampValue;
    private formatValue;
    protected updated(changed: PropertyValues): void;
    private syncFormState;
    formResetCallback(): void;
    focus(options?: FocusOptions): void;
    private emitValue;
    private applyValue;
    private stepBy;
    private stopHold;
    private startHold;
    private finishHold;
    private commitDraft;
    private handleInput;
    private handleBlur;
    private handleKeyDown;
    private handleLabelPointerDown;
    private handleLabelPointerMove;
    private handleLabelPointerUp;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-number-input': TNumberInput;
    }
}
