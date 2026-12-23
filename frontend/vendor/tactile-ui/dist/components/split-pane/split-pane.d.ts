import { LitElement, type PropertyValues } from 'lit';
export type SplitOrientation = 'horizontal' | 'vertical';
export interface TSplitResizeDetail {
    position: number;
}
/**
 * `<t-split-pane>` — Resizable architectural split layout featuring a crisp 1px
 * hairline rail, 480Hz floating capsule handle with tactile stretch & clamp stop
 * cues, live ratio HUD readout, keyboard resizing, and double-click spring reset.
 */
export declare class TSplitPane extends LitElement {
    orientation: SplitOrientation;
    position: number;
    min: number;
    max: number;
    disabled: boolean;
    label: string;
    private dragging;
    private hovered;
    private clamped;
    private showHud;
    private containerEl?;
    private handleEl?;
    private readonly springs;
    private posSpring?;
    private handleSpring?;
    private leanSpring?;
    private handleScale;
    private handleLean;
    private hudTimer?;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private clamp;
    private flashHud;
    private paintHandle;
    private syncHandleSpring;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private emit;
    private updateFromPointer;
    private handleKeyDown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-split-pane': TSplitPane;
    }
}
