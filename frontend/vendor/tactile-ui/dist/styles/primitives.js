import { css as r } from "lit";
const a = r`
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .label {
    font-size: var(--t-text-sm);
    font-weight: 500;
    color: var(--t-fg-primary);
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  .req {
    color: var(--t-danger);
  }

  .meta {
    font-size: var(--t-text-xs);
    line-height: var(--t-leading-tight);
    color: var(--t-fg-muted);
  }

  .meta.error {
    color: var(--t-danger);
  }
`, e = r`
  .panel[popover] {
    position: fixed;
    inset: auto;
    margin: 0;
    border: 0;
    border-radius: var(--t-radius-lg);
    background-color: var(--t-bg-elevated);
    color: var(--t-fg-primary);
    box-shadow: var(--t-shadow-popover);
    outline: none;
    will-change: transform, opacity;
  }

  .panel[data-closing] {
    pointer-events: none;
  }
`, o = r`
  @supports not selector(::-webkit-scrollbar) {
    textarea,
    .panel,
    .body {
      scrollbar-width: thin;
      scrollbar-color: var(--t-scrollbar-thumb) transparent;
    }
  }

  textarea::-webkit-scrollbar,
  .panel::-webkit-scrollbar,
  .body::-webkit-scrollbar {
    width: var(--t-scrollbar-size, 12px);
    height: var(--t-scrollbar-size, 12px);
  }

  textarea::-webkit-scrollbar-thumb,
  .panel::-webkit-scrollbar-thumb,
  .body::-webkit-scrollbar-thumb {
    background-color: var(--t-scrollbar-thumb);
    border-radius: 9999px;
    border: 3px solid transparent;
    background-clip: content-box;
  }

  textarea::-webkit-scrollbar-thumb:hover,
  .panel::-webkit-scrollbar-thumb:hover,
  .body::-webkit-scrollbar-thumb:hover {
    background-color: var(--t-scrollbar-thumb-hover);
  }

  textarea::-webkit-scrollbar-thumb:active,
  .panel::-webkit-scrollbar-thumb:active,
  .body::-webkit-scrollbar-thumb:active {
    background-color: var(--t-scrollbar-thumb-active);
  }

  textarea::-webkit-scrollbar-track,
  .panel::-webkit-scrollbar-track,
  .body::-webkit-scrollbar-track {
    background: transparent;
  }

  textarea::-webkit-scrollbar-button,
  textarea::-webkit-scrollbar-corner,
  .panel::-webkit-scrollbar-button,
  .panel::-webkit-scrollbar-corner,
  .body::-webkit-scrollbar-button,
  .body::-webkit-scrollbar-corner {
    display: none;
    width: 0;
    height: 0;
  }
`;
export {
  a as fieldStyles,
  o as matteScrollbarStyles,
  e as popoverPanelStyles
};
