import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export type PinInputType = 'numeric' | 'alphanumeric';
export type PinInputSize = 'sm' | 'md' | 'lg';
export interface TPinInputChangeDetail {
    value: string;
}
/**
 * `<t-pin-input>` — Segmented OTP / verification code input backed by
 * `ElementInternals`, with 480Hz per-cell pop spring on entry, horizontal
 * recoil shake on invalid input, smart paste distribution, and masking.
 */
export declare class TPinInput extends FormControlElement {
    length: number;
    value: string;
    type: PinInputType;
    mask: boolean;
    separatorAt: number;
    size: PinInputSize;
    label: string;
    hint: string;
    error: string;
    private focusedIndex;
    private rowEl?;
    private cellEls?;
    private readonly springs;
    private shakeSpring?;
    private cellPopSprings;
    private initialValue;
    connectedCallback(): void;
    formResetCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private ensurePopSprings;
    private triggerPop;
    private triggerShake;
    private isValidChar;
    private getChars;
    private syncFormState;
    private commitValue;
    private focusCell;
    private handleInput;
    private handleKeyDown;
    private handlePaste;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-pin-input': TPinInput;
    }
}
