import { LitElement, type PropertyValues } from 'lit';
/**
 * Base class for native form-associated controls powered by `ElementInternals`.
 *
 * Automatically participates in `<form>` submission (`FormData`), `form.reset()`,
 * fieldset disabling, `<label for="...">`, Constraint Validation, and CSS
 * custom states (`:state(disabled)`, `:state(invalid)`).
 */
export declare abstract class FormControlElement extends LitElement {
    static formAssociated: boolean;
    static shadowRootOptions: ShadowRootInit;
    protected readonly internals: ElementInternals;
    name: string;
    disabled: boolean;
    required: boolean;
    constructor();
    get form(): HTMLFormElement | null;
    get validity(): ValidityState;
    get validationMessage(): string;
    checkValidity(): boolean;
    reportValidity(): boolean;
    protected setCustomState(name: string, active: boolean): void;
    protected syncValidity(opts: {
        formValue: string | null;
        isEmpty: boolean;
        error?: string;
        anchor?: HTMLElement;
        missingMessage?: string;
    }): void;
    formDisabledCallback(disabled: boolean): void;
    protected updated(changed: PropertyValues): void;
}
