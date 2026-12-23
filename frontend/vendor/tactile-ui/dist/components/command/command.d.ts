import { LitElement, type PropertyValues } from 'lit';
import type { TCommandItem } from './command-item.js';
export type CommandCloseReason = 'escape' | 'backdrop' | 'select' | 'programmatic';
export interface TCommandSelectDetail {
    value: string;
    item: TCommandItem;
}
export interface TCommandCloseDetail {
    reason: CommandCloseReason;
}
/**
 * `<t-command>` — Native Top-Layer Command Palette (`⌘K`) with opaque matte
 * architecture, live fuzzy/token filtering, 480Hz entrance spring, and unified
 * pointer + keyboard gliding magnetic highlight pill.
 */
export declare class TCommand extends LitElement {
    open: boolean;
    hotkey: string;
    placeholder: string;
    emptyLabel: string;
    heading: string;
    private queryText;
    private activeIndex;
    private hasMatches;
    private dialogEl?;
    private inputEl?;
    private listEl?;
    private highlightEl?;
    private readonly springs;
    private motionSpring?;
    private hlYSpring?;
    private hlHSpring?;
    private hlVisible;
    private static readonly ENTER_SPRING;
    private static readonly EXIT_SPRING;
    connectedCallback(): void;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private getAllItems;
    private getVisibleEnabledItems;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private handleGlobalKeyDown;
    private syncDialog;
    private applyFilter;
    private setActiveIndex;
    show(): void;
    toggle(): void;
    hide(reason?: CommandCloseReason): void;
    private selectItem;
    private handleInput;
    private handleClear;
    private handleKeyDown;
    private handleListPointerMove;
    private handleListClick;
    private handleNativeCancel;
    private handleBackdropClick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-command': TCommand;
    }
}
