import { LitElement } from 'lit';
/**
 * `<t-command-group>` — Labeled section inside `<t-command>` that auto-hides
 * when all of its `<t-command-item>` children are filtered out.
 */
export declare class TCommandGroup extends LitElement {
    label: string;
    connectedCallback(): void;
    protected updated(): void;
    syncVisibility(): boolean;
    static styles: import("lit").CSSResult[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-command-group': TCommandGroup;
    }
}
