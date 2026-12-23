import { css as o } from "lit";
const r = o`
  :host {
    box-sizing: border-box;
    font-family: var(--t-font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  :host([hidden]) {
    display: none !important;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /* Preserve crisp control boundaries when Windows Forced Colors strips box-shadows */
  @media (forced-colors: active) {
    button,
    [role='slider'],
    [role='switch'],
    [role='checkbox'],
    [role='tablist'],
    [role='combobox'],
    [role='listbox'],
    [role='menu'],
    [role='radiogroup'],
    [role='radio'],
    [role='progressbar'],
    [role='tooltip'],
    [role='spinbutton'],
    [role='alert'],
    [role='dialog'],
    [part='well'],
    [part='track'],
    [part='dialog'],
    [part='base'] {
      outline: 1px solid CanvasText;
      outline-offset: -1px;
    }

    :focus-visible {
      outline: 2px solid Highlight !important;
      outline-offset: 2px !important;
    }
  }
`;
export {
  r as sharedStyles
};
