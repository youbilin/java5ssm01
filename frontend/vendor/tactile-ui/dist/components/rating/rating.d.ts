import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export type RatingSize = 'sm' | 'md' | 'lg';
export interface TRatingChangeDetail {
    value: number;
}
/**
 * `<t-rating>` — Sculpted star rating control with optional half-star precision,
 * 480Hz elastic pop on selection, keyboard navigation, and `ElementInternals`.
 */
export declare class TRating extends FormControlElement {
    value: number;
    max: number;
    allowHalf: boolean;
    readonly: boolean;
    showValue: boolean;
    size: RatingSize;
    label: string;
    private hoverValue;
    private starBtns?;
    private readonly springs;
    private popSprings;
    private uid;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private ensurePopSprings;
    private triggerPop;
    private valueFromPointer;
    private commit;
    private handleKeyDown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-rating': TRating;
    }
}
