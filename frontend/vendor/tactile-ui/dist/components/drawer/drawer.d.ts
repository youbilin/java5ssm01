import { LitElement, type PropertyValues } from 'lit';
export type DrawerSide = 'right' | 'left' | 'bottom';
export type DrawerCloseReason = 'escape' | 'backdrop' | 'close-button' | 'programmatic';
export interface TDrawerCloseDetail {
    reason: DrawerCloseReason;
}
/**
 * `<t-drawer>` — Native Top-Layer edge sheet drawer (`right | left | bottom`)
 * with 480Hz edge slide spring, synchronized backdrop fade, and clean matte
 * architecture (zero backdrop-filter blur).
 */
export declare class TDrawer extends LitElement {
    open: boolean;
    side: DrawerSide;
    heading: string;
    description: string;
    noBackdropClose: boolean;
    private hasFooter;
    private dialogEl?;
    private readonly springs;
    private motionSpring?;
    private static readonly ENTER_SPRING;
    private static readonly EXIT_SPRING;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncDrawer;
    show(): void;
    hide(reason?: DrawerCloseReason): void;
    private handleNativeCancel;
    private handleBackdropClick;
    private handleFooterSlot;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-drawer': TDrawer;
    }
}
