import { type PropertyValues } from 'lit';
import { FormControlElement } from '../../primitives/form-control.js';
import type { CalendarMode } from './calendar.js';
export type DatePickerSize = 'sm' | 'md' | 'lg';
/**
 * `<t-date-picker>` — Matte date & date-range field with Top-Layer Popover
 * hosting `<t-calendar>`, Form-Associated `ElementInternals`, and 480Hz motion.
 */
export declare class TDatePicker extends FormControlElement {
    mode: CalendarMode;
    value: string;
    rangeStart: string;
    rangeEnd: string;
    min: string;
    max: string;
    locale: string;
    todayLabel: string;
    label: string;
    hint: string;
    error: string;
    placeholder: string;
    clearable: boolean;
    size: DatePickerSize;
    open: boolean;
    private triggerEl?;
    private panelEl?;
    private readonly springs;
    private panelSpring?;
    private cleanupFloating?;
    private currentSide;
    constructor();
    disconnectedCallback(): void;
    formResetCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    private syncFormState;
    private positionPanel;
    private syncPopover;
    private handleCalendarChange;
    private handleClear;
    private getDisplayText;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-date-picker': TDatePicker;
    }
}
