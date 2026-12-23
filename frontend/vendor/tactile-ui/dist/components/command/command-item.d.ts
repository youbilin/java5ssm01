import { LitElement } from 'lit';
/**
 * `<t-command-item>` — Single actionable row inside `<t-command>` / `<t-command-group>`.
 */
export declare class TCommandItem extends LitElement {
    value: string;
    keywords: string;
    description: string;
    shortcut: string;
    disabled: boolean;
    active: boolean;
    get displayLabel(): string;
    matchesQuery(query: string): boolean;
    connectedCallback(): void;
    protected updated(): void;
    static styles: import("lit").CSSResult[];
    private renderShortcuts;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-command-item': TCommandItem;
    }
}
