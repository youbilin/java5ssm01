import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
export interface TSelectChangeDetail {
    value: string;
    label: string;
}
/**
 * `<t-select>` — Tactile dropdown select with native Top-Layer Popover API,
 * rock-solid combobox trigger opening immediately on pointerdown, crisp
 * origin-aware spring panel, and magnetic hover + keyboard highlight pill.
 */
export declare class TSelect extends FormControlElement {
    value: string;
    label: string;
    placeholder: string;
    hint: string;
    error: string;
    size: 'sm' | 'md' | 'lg';
    open: boolean;
    private selectedLabel;
    private activeIndex;
    private triggerEl?;
    private panelEl?;
    private highlightEl?;
    private readonly springs;
    private panelSpring?;
    private hlYSpring?;
    private hlHSpring?;
    private cleanupFloating?;
    private currentSide;
    private hlVisible;
    private toggledOnPointerDown;
    private defaultValue;
    private typeahead;
    private typeaheadTimer?;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private getOptions;
    private getEnabledIndices;
    private readOptValue;
    private readOptLabel;
    private syncOptions;
    private syncFormState;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    formResetCallback(): void;
    focus(options?: FocusOptions): void;
    private positionPanel;
    private syncPopover;
    private setActiveIndex;
    private openSelect;
    private close;
    private selectOption;
    private handleTriggerPointerDown;
    private handleTriggerClick;
    private handleKeyDown;
    private handlePanelPointerMove;
    private handlePanelPointerLeave;
    private handlePanelClick;
    private handleSlotChange;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-select': TSelect;
    }
}
