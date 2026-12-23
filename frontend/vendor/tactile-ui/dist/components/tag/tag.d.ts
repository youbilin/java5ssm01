import { LitElement } from 'lit';
export type TagTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export type TagSize = 'sm' | 'md';
/**
 * `<t-tag>` — Opaque matte removable tag with crisp 1px keyline, optional
 * semantic status dot, keyboard-accessible remove button, and 480Hz width +
 * flex-gap collapse spring exit so sibling tags glide smoothly into place.
 */
export declare class TTag extends LitElement {
    tone: TagTone;
    size: TagSize;
    removable: boolean;
    disabled: boolean;
    removeLabel: string;
    private tagEl?;
    private readonly springs;
    private exitSpring?;
    private removing;
    private startWidth;
    private gapToAbsorb;
    private gapSide;
    static styles: import("lit").CSSResult[];
    private clearExitStyles;
    protected firstUpdated(): void;
    restore(): void;
    private requestRemove;
    private handleRemoveClick;
    private handleRemoveKeyDown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-tag': TTag;
    }
}
