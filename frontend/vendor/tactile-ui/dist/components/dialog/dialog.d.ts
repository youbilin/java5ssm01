import { LitElement, type PropertyValues } from 'lit';
export type DialogSize = 'sm' | 'md' | 'lg';
export type DialogTone = 'default' | 'danger';
export type DialogCloseReason = 'escape' | 'backdrop' | 'close-button' | 'programmatic';
export interface TDialogCloseDetail {
    reason: DialogCloseReason;
}
/**
 * `<t-dialog>` — Native Top-Layer architectural modal dialog with 480Hz spring
 * entrance, tactile locked-backdrop recoil bump, `icon` & `footer-start` slots,
 * `size` (`sm | md | lg`), and `tone` (`default | danger`) — zero blur.
 */
export declare class TDialog extends LitElement {
    open: boolean;
    size: DialogSize;
    tone: DialogTone;
    heading: string;
    description: string;
    noBackdropClose: boolean;
    private hasFooter;
    private hasFooterStart;
    private hasIcon;
    private dialogEl?;
    private readonly springs;
    private motionSpring?;
    private nudgeSpring?;
    static styles: import("lit").CSSResult[];
    private static readonly ENTER_SPRING;
    private static readonly EXIT_SPRING;
    private static readonly NUDGE_SPRING;
    private paintTransform;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncDialog;
    show(): void;
    hide(reason?: DialogCloseReason): void;
    private handleNativeCancel;
    private handleBackdropClick;
    private hasSlotContent;
    private handleFooterSlot;
    private handleFooterStartSlot;
    private handleIconSlot;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-dialog': TDialog;
    }
}
