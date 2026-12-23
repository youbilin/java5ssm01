import { LitElement, type PropertyValues } from 'lit';
export type CarouselControlsMode = 'dock' | 'overlay' | 'none';
export interface TCarouselChangeDetail {
    index: number;
    count: number;
}
/**
 * `<t-carousel>` — 480Hz spring-driven horizontal slide showcase with pointer
 * drag + rubber-band edge resistance, an integrated architectural control dock
 * (tabular counter, recessed pill track, paired rocker switch), optional edge
 * overlay mode, keyboard navigation, and hover-pausing autoplay.
 */
export declare class TCarousel extends LitElement {
    index: number;
    loop: boolean;
    autoplay: number;
    controls: CarouselControlsMode;
    showArrows: boolean;
    showDots: boolean;
    label: string;
    private count;
    private viewportEl?;
    private trackEl?;
    private readonly springs;
    private offsetSpring?;
    private dragging;
    private dragStartX;
    private dragDeltaX;
    private hovered;
    private autoplayTimer?;
    connectedCallback(): void;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncCount;
    private clampIndex;
    private emit;
    goTo(i: number): void;
    next(): void;
    prev(): void;
    private startAutoplay;
    private stopAutoplay;
    private handlePointerDown;
    private handlePointerMove;
    private handlePointerUp;
    private renderDots;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-carousel': TCarousel;
    }
}
