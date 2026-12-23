import { LitElement } from 'lit';
export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerVariant = 'spark' | 'token' | 'wave' | 'orbit' | 'prism' | 'stream' | 'matrix' | 'equalizer' | 'diamond' | 'eclipse' | 'pendulum' | 'ribbon';
/**
 * `<t-spinner>` — 12 silky, distinctive, zero-clutter loading indicators:
 *
 * AI-Streaming & Thinking Suite:
 * - `spark`: 4-point astroid star gently breathing & gliding 90° with satellite spark
 * - `token`: variable-width rounded token pills cascading into a breathing cursor
 * - `wave`: 3 slender vertical neural-pulse pills riding a silky traveling sine wave
 * - `orbit`: two unequal-mass dots orbiting a tilted 3D-feeling elliptical path
 * - `prism`: concentric counter-rotating rounded diamonds around a fixed core dot
 * - `stream`: 3 prose-length streaming lines sweeping with luminous crest opacity
 *
 * Precision Mechanical Suite:
 * - `matrix` (default): 3×3 rounded-squircle fluid diagonal harmonic wave
 * - `equalizer`: 4 finely proportioned vertical pill capsules riding a sine wave
 * - `diamond`: 4 corner squircles blooming outward while rotating 90°
 * - `eclipse`: dual opposing rounded-cap crescent arcs orbiting inside a hairline ring
 * - `pendulum`: 4-sphere Newton's cradle with gravity-eased outer swings
 * - `ribbon`: liquid elastic capsule slug gliding across a recessed track
 */
export declare class TSpinner extends LitElement {
    size: SpinnerSize;
    variant: SpinnerVariant;
    label: string;
    connectedCallback(): void;
    static styles: import("lit").CSSResult[];
    private renderVisual;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        't-spinner': TSpinner;
    }
}
