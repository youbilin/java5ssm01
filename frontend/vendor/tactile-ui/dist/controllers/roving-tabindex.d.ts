import type { ReactiveController, ReactiveControllerHost } from 'lit';
export interface RovingTabindexOptions<T extends HTMLElement> {
    /** Returns all candidate items in DOM order. */
    getItems: () => T[];
    /** Optional predicate to skip disabled or hidden items. */
    isDisabled?: (item: T) => boolean;
    /** Navigation axis; defaults to 'horizontal'. */
    orientation?: 'horizontal' | 'vertical' | 'both';
    /** Wrap around from last to first item; defaults to true. */
    loop?: boolean;
    /** Callback fired when keyboard navigation moves focus to an item. */
    onNavigate?: (item: T, index: number) => void;
}
/**
 * Reusable WAI-ARIA Roving Tabindex controller for Tabs, Menus, RadioGroups,
 * and Toolbars. Keeps exactly one tabbable item (`tabindex="0"`) at a time.
 */
export declare class RovingTabindexController<T extends HTMLElement> implements ReactiveController {
    private readonly host;
    private readonly options;
    constructor(host: ReactiveControllerHost & HTMLElement, options: RovingTabindexOptions<T>);
    hostConnected(): void;
    hostDisconnected(): void;
    /** Ensures only the active (or first enabled) item has tabindex="0". */
    syncTabindex(activeItem?: T | null): void;
    private handleKeyDown;
}
