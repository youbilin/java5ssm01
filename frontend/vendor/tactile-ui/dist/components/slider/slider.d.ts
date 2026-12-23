import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export interface TSliderChangeDetail {
    value: number;
}
/**
 * `<t-slider>` — Flush Integrated Precision Fader.
 *
 * Slim 14px concentric machined frame (5px outer / 3px inner) with subtle
 * internal calibration hairlines, hover aim guide, and a flush 2px index pip
 * nested inside the active bar. 100% GPU `translate3d` oil-damped 480Hz spring,
 * zero external protrusions.
 */
export declare class TSlider extends FormControlElement {
    min: number;
    max: number;
    step: number;
    value: number;
    label: string;
    unit: string;
    showValue: boolean;
    private dragging;
    private railEl?;
    private channelEl?;
    private slotEl?;
    private fillEl?;
    private pipEl?;
    private ghostEl?;
    private readonly springs;
    private ratioSpring?;
    private activeSpring?;
    private overdragSpring?;
    private pointerActive;
    private hovering;
    private lastClientX;
    private preciseValue;
    private defaultValue;
    private initialized;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private get targetRatio();
    private paintTransform;
    private paintOverdrag;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    formResetCallback(): void;
    private clampAndSnap;
    private updateFromPointer;
    private updateGhost;
    private handlePointerEnter;
    private handlePointerLeave;
    private handlePointerDown;
    private handlePointerMove;
    private handlePointerUp;
    private handleDoubleClick;
    private handleKeyDown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-slider': TSlider;
    }
}
