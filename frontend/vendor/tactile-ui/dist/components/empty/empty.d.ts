import { LitElement } from 'lit';
export type EmptySize = 'sm' | 'md' | 'lg';
export type EmptyVariant = 'default' | 'bordered' | 'sunken';
/**
 * `<t-empty>` — Architectural blueprint empty state placeholder with subtle
 * dot-matrix drafting field, L-shaped corner registration marks, dual-weight
 * reticle emblem, and optional `action` slot.
 */
export declare class TEmpty extends LitElement {
    heading: string;
    description: string;
    size: EmptySize;
    variant: EmptyVariant;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-empty': TEmpty;
    }
}
