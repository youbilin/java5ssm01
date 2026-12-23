import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export type ColorPickerSize = 'sm' | 'md' | 'lg';
export interface TColorPickerChangeDetail {
    value: string;
}
/**
 * `<t-color-picker>` — Matte architectural HSV color picker with 2D saturation/
 * value board, hue rail, editable HEX readout, copy action, swatch grid,
 * Top-Layer Popover API, and `ElementInternals`.
 */
export declare class TColorPicker extends FormControlElement {
    value: string;
    swatches: string[];
    label: string;
    hint: string;
    error: string;
    inline: boolean;
    size: ColorPickerSize;
    open: boolean;
    private hue;
    private sat;
    private val;
    private hexDraft;
    private copied;
    private triggerEl?;
    private panelEl?;
    private svEl?;
    private hueEl?;
    private readonly springs;
    private panelSpring?;
    private cleanupFloating?;
    private currentSide;
    private draggingSV;
    private draggingHue;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    formResetCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncFromHex;
    private positionPanel;
    private syncPopover;
    private emitHex;
    private updateSVFromEvent;
    private updateHueFromEvent;
    private handleCopy;
    private renderBoard;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-color-picker': TColorPicker;
    }
}
