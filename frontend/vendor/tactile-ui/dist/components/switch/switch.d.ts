import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export interface TSwitchChangeDetail {
    checked: boolean;
}
/**
 * `<t-switch>` — Borderless matte toggle switch driven by continuous-velocity
 * GPU `transform` springs (ZERO `width` or `left` layout animations).
 */
export declare class TSwitch extends FormControlElement {
    checked: boolean;
    value: string;
    size: 'sm' | 'md';
    private trackEl?;
    private thumbEl?;
    private readonly springs;
    private posSpring?;
    private squishSpring?;
    private defaultChecked;
    private initialized;
    private pointerDownActive;
    private dragging;
    private dragStartX;
    private dragStartChecked;
    private dragProgress;
    private suppressNextClick;
    private static readonly SQUISH_DOWN;
    private static readonly SQUISH_UP;
    private static readonly DRAG_FOLLOW;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private get travelPx();
    private renderThumbTransform;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    formResetCallback(): void;
    private clearDragPreview;
    private handlePointerDown;
    private handlePointerMove;
    private handlePointerUp;
    private commitChecked;
    private toggle;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-switch': TSwitch;
    }
}
