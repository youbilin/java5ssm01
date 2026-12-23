import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export type ComboboxSize = 'sm' | 'md' | 'lg';
export interface TComboboxChangeDetail {
    value: string;
    values: string[];
    label: string;
    labels: string[];
}
/**
 * `<t-combobox>` — Searchable single & multi-select combobox reusing `<t-option>`
 * children, with native Form-Associated `ElementInternals`, Top-Layer Popover API,
 * 480Hz open/close spring, and gliding active-row magnetic highlight.
 */
export declare class TCombobox extends FormControlElement {
    value: string;
    values: string[];
    multiple: boolean;
    label: string;
    hint: string;
    error: string;
    placeholder: string;
    emptyLabel: string;
    clearable: boolean;
    size: ComboboxSize;
    open: boolean;
    private queryText;
    private activeIndex;
    private hasMatches;
    private focused;
    private controlEl?;
    private inputEl?;
    private panelEl?;
    private highlightEl?;
    private readonly springs;
    private panelSpring?;
    private hlYSpring?;
    private hlHSpring?;
    private cleanupFloating?;
    private currentSide;
    private hlVisible;
    private initialValue;
    private initialValues;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    formResetCallback(): void;
    static styles: import("lit").CSSResult[];
    private getOptions;
    private getVisibleEnabledOptions;
    private getSelectedOptions;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncOptions;
    private applyFilter;
    private positionPanel;
    private syncPopover;
    private setActiveIndex;
    private emitChange;
    private selectOption;
    private removeChip;
    private handleClear;
    private handleInput;
    private handleKeyDown;
    private handleControlClick;
    private handlePanelPointerMove;
    private handlePanelClick;
    private getDisplayInputValue;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-combobox': TCombobox;
    }
}
