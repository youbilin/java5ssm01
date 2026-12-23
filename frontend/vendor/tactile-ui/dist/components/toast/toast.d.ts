import { LitElement } from 'lit';
export type ToastTone = 'neutral' | 'success' | 'danger';
export interface ToastOptions {
    detail?: string;
    tone?: ToastTone;
    duration?: number;
}
/**
 * `<t-toast>` — Native Popover API Top-Layer elastic toast stack.
 *
 * Supports up to 3 simultaneous stacked toasts (Sonner-style deck) driven by
 * 480Hz continuous-velocity springs, with hover fan-out, auto-dismiss pause on
 * hover, and smooth spring exit before releasing the Top Layer.
 */
export declare class TToast extends LitElement {
    duration: number;
    maxVisible: number;
    private items;
    private expanded;
    private popoverEl?;
    private nextId;
    static styles: import("lit").CSSResult[];
    disconnectedCallback(): void;
    private getCardEl;
    private paintItem;
    private layoutStack;
    private startTimer;
    private pauseTimers;
    private resumeTimers;
    private handleStackEnter;
    private handleStackLeave;
    show(message: string, opts?: ToastOptions): number;
    dismiss(id: number): void;
    hide(id?: number): void;
    private removeItem;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-toast': TToast;
    }
}
