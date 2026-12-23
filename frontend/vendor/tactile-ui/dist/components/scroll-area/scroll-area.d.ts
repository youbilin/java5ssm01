import { LitElement, type PropertyValues } from 'lit';
export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';
export type ScrollAreaType = 'hover' | 'scroll' | 'always';
/**
 * `<t-scroll-area>` — Vernier Architectural Shuttle Scrollbar:
 * - 100% native effortless scrolling (never hijacked or stalled)
 * - 480Hz boundary rubber-band recoil translating `.content` & flaring end-stop ticks
 * - Precision rail centerline with etched accent progress filament & end-stop caps
 * - Machined `3px`-radius shuttle carriage with center accent index pip & inverted drag lock
 * - Direct 1:1 thumb drag, smooth rail-click paging, vertical-wheel → horizontal scroll
 * - Optional floating mono `%` telemetry readout (`show-progress`)
 */
export declare class TScrollArea extends LitElement {
    orientation: ScrollAreaOrientation;
    type: ScrollAreaType;
    showProgress: boolean;
    label: string;
    private viewportEl?;
    private contentEl?;
    private railYEl?;
    private thumbYEl?;
    private fillYEl?;
    private railXEl?;
    private thumbXEl?;
    private fillXEl?;
    private edgeTopEl?;
    private edgeBottomEl?;
    private hudEl?;
    private readonly springs;
    private opacitySpring?;
    private overYSpring?;
    private overXSpring?;
    private hudSpring?;
    private hudPosSpring?;
    private resizeObserver?;
    private rafPending;
    private hovered;
    private dragging;
    private hideTimer?;
    private hudTimer?;
    private activeAxis;
    private thumbYSize;
    private thumbXSize;
    private thumbYOffset;
    private thumbXOffset;
    private thumbYTravel;
    private thumbXTravel;
    private maxScrollY;
    private maxScrollX;
    private lastHudPct;
    static styles: import("lit").CSSResult[];
    get viewport(): HTMLElement | null;
    scrollToTop(smooth?: boolean): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private paintThumbY;
    private paintThumbX;
    private paintContentOver;
    private updateEdges;
    private updateHud;
    private paintHud;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private scheduleMeasure;
    private measure;
    private syncYVisuals;
    private syncXVisuals;
    private normalizeDelta;
    private pushRubberBand;
    private handleWheel;
    private handleScroll;
    private reveal;
    private revealHud;
    private scheduleHide;
    private handlePointerEnter;
    private handlePointerLeave;
    private handleRailPointerDown;
    private handleThumbPointerDown;
    private handleThumbPointerMove;
    private handleThumbPointerUp;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-scroll-area': TScrollArea;
    }
}
