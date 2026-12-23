import { FormControlElement } from '../../primitives/form-control.js';
export type UploadFileStatus = 'ready' | 'uploading' | 'done' | 'error';
export interface UploadFileItem {
    id: string;
    file?: File;
    name: string;
    size: number;
    ext: string;
    status: UploadFileStatus;
    progress: number;
    error?: string;
}
/**
 * `<t-upload>` — Architectural matte file dropzone & upload queue backed by
 * `ElementInternals`, with 480Hz drag-over lift spring, tabular size plates,
 * thin progress rail, and optional progress simulation.
 */
export declare class TUpload extends FormControlElement {
    accept: string;
    multiple: boolean;
    maxSize: number;
    maxFiles: number;
    label: string;
    heading: string;
    description: string;
    hint: string;
    error: string;
    simulateProgress: boolean;
    private files;
    private dragging;
    private inputEl?;
    private zoneEl?;
    private readonly springs;
    private liftSpring?;
    private timers;
    private seq;
    disconnectedCallback(): void;
    formResetCallback(): void;
    static styles: import("lit").CSSResult[];
    protected firstUpdated(): void;
    private syncFormState;
    addFiles(input: FileList | File[]): void;
    /** Programmatically enqueue a simulated file item (useful for demos/tests). */
    addMockFile(name: string, size: number): void;
    private startSimulation;
    updateFile(id: string, patch: Partial<UploadFileItem>): void;
    removeFile(id: string): void;
    clear(): void;
    private handleDragEnter;
    private handleDragOver;
    private handleDragLeave;
    private handleDrop;
    private openPicker;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-upload': TUpload;
    }
}
