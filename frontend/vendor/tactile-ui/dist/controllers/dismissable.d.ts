import type { ReactiveController, ReactiveControllerHost } from 'lit';
export interface DismissableOptions {
    /** Whether the dismissable layer is currently open. */
    isOpen: () => boolean;
    /** Called when the user presses Escape or clicks outside. */
    onDismiss: (reason: 'escape' | 'outside') => void;
    /** Optional root container to treat as "inside" (defaults to host). */
    getBoundary?: () => HTMLElement | null;
}
/**
 * LIFO dismissable layer controller — ensures pressing Escape only closes
 * the topmost open overlay in nested modal/popover stacks.
 */
export declare class DismissableController implements ReactiveController {
    private readonly host;
    private readonly options;
    private active;
    constructor(host: ReactiveControllerHost & HTMLElement, options: DismissableOptions);
    hostUpdated(): void;
    hostDisconnected(): void;
    private activate;
    private deactivate;
    private isTopmost;
    private handleKeyDown;
    private handlePointerDown;
}
