import { style } from "@fia/core";

/**
 * Every rule of the library. Colors are custom properties, so an app changes
 * them by setting its own; `light-dark()` follows the app's `color-scheme`, so
 * an app that never mentions it stays light. `:where()` lets the app's `:root`
 * win even when its CSS comes first, as an imported file does.
 */
const CSS = `
:where(:root) {
  --fui-radius: 8px;
  --fui-bg: light-dark(#ffffff, #0c0c10);
  --fui-bg-mute: light-dark(#f1f1f4, #1a1a22);
  --fui-text: light-dark(#17171c, #ececf1);
  --fui-text-2: light-dark(#4b4b55, #b0b0ba);
  --fui-border: light-dark(#e5e5ea, #24242d);
  --fui-edge: light-dark(#686872, #8a8a96);
  --fui-on: light-dark(#ffffff, #0c0c10);
  --fui-primary: light-dark(#4f46e5, #818cf8);
  --fui-primary-strong: light-dark(#4338ca, #a5b4fc);
  --fui-primary-soft: light-dark(#eef0ff, #1d1e34);
  --fui-neutral: light-dark(#4b4b55, #b0b0ba);
  --fui-neutral-strong: light-dark(#17171c, #ececf1);
  --fui-neutral-soft: light-dark(#f1f1f4, #1a1a22);
  --fui-success: light-dark(#047857, #34d399);
  --fui-success-strong: light-dark(#065f46, #6ee7b7);
  --fui-success-soft: light-dark(#e7f6f0, #10261f);
  --fui-warning: light-dark(#b45309, #fbbf24);
  --fui-warning-strong: light-dark(#92400e, #fcd34d);
  --fui-warning-soft: light-dark(#fdf3e3, #2b2210);
  --fui-rating: light-dark(#c96a05, #fbbf24);
  --fui-error: light-dark(#dc2626, #f87171);
  --fui-error-strong: light-dark(#b91c1c, #fca5a5);
  --fui-error-soft: light-dark(#fdecec, #2e1518);
}

.fui-primary { --c: var(--fui-primary); --c-strong: var(--fui-primary-strong); --c-soft: var(--fui-primary-soft); }
.fui-neutral { --c: var(--fui-neutral); --c-strong: var(--fui-neutral-strong); --c-soft: var(--fui-neutral-soft); }
.fui-success { --c: var(--fui-success); --c-strong: var(--fui-success-strong); --c-soft: var(--fui-success-soft); }
.fui-warning { --c: var(--fui-warning); --c-strong: var(--fui-warning-strong); --c-soft: var(--fui-warning-soft); }
.fui-error { --c: var(--fui-error); --c-strong: var(--fui-error-strong); --c-soft: var(--fui-error-soft); }

.fui-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 18px;
  border: 1px solid transparent;
  border-radius: var(--fui-radius);
  font: inherit;
  font-size: 0.94rem;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, box-shadow 0.15s;
}
.fui-button:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-button-small { min-height: 32px; padding: 3px 12px; font-size: 0.85rem; gap: 6px; }
.fui-button-large { min-height: 48px; padding: 10px 24px; font-size: 1.05rem; }
.fui-button-wide { width: 100%; }
.fui-button-contained { background: var(--c); color: var(--fui-on); }
.fui-button-contained:hover { background: var(--c-strong); box-shadow: 0 2px 8px rgb(0 0 0 / 0.16); }
.fui-button-outlined { background: transparent; border-color: var(--c); color: var(--c-strong); }
.fui-button-outlined:hover { background: var(--c-soft); }
.fui-button-text { background: transparent; color: var(--c-strong); }
.fui-button-text:hover { background: var(--c-soft); }
.fui-button:disabled { background: var(--fui-bg-mute); border-color: transparent; color: var(--fui-edge); box-shadow: none; cursor: not-allowed; }
.fui-button-outlined:disabled { background: transparent; border-color: var(--fui-border); }
.fui-button-text:disabled { background: transparent; }
.fui-button[aria-disabled="true"] { cursor: progress; }

.fui-spinner {
  box-sizing: border-box;
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: fui-spin 0.8s linear infinite;
}
@keyframes fui-spin { to { transform: rotate(360deg); } }

/* Headings and paragraphs have two classes in their selectors, so that an app's own .page h2 doesn't win */

/* Fields: Text Field, Select, Slider */

.fui-field { box-sizing: border-box; width: 100%; max-width: 420px; color: var(--fui-text); }
.fui-label { display: block; padding: 0; font-size: 0.9rem; font-weight: 600; line-height: 1.4; color: var(--fui-text); }
.fui-star { color: var(--fui-error); }
.fui-input {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 42px;
  margin-top: 6px;
  padding: 8px 12px;
  border: 1px solid var(--fui-edge);
  border-radius: var(--fui-radius);
  background: var(--fui-bg);
  color: var(--fui-text);
  font: inherit;
  line-height: 1.5;
  transition: border-color 0.15s;
}
.fui-input::placeholder { color: var(--fui-edge); opacity: 1; }
.fui-input:hover { border-color: var(--fui-text); }
.fui-input:focus-visible { border-color: var(--fui-primary); outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-input[aria-invalid="true"] { border-color: var(--fui-error); }
.fui-input[aria-invalid="true"]:focus-visible { outline-color: var(--fui-error); }
.fui-input:disabled { border-color: var(--fui-border); background: var(--fui-bg-mute); color: var(--fui-edge); cursor: not-allowed; }
textarea.fui-input { resize: vertical; }
.fui-select, .fui-combo {
  appearance: none;
  padding-right: 38px;
  background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(-45deg, transparent 50%, currentColor 50%);
  background-position: right 19px center, right 14px center;
  background-size: 5px 5px;
  background-repeat: no-repeat;
}
.fui-select { cursor: pointer; }
.fui-select option { background: var(--fui-bg); color: var(--fui-text); }
:is(.fui-field, .fui-choice-field, .fui-group) .fui-message { margin: 0; font-size: 0.86rem; line-height: 1.5; color: var(--fui-text-2); }
:is(.fui-field, .fui-choice-field, .fui-group) .fui-message:not(:empty) { margin-top: 6px; }
:is(.fui-field, .fui-choice-field, .fui-group) .fui-message-error { color: var(--fui-error-strong); }

/* Checkbox, Radio Group, Switch */

.fui-choice-field { position: relative; display: inline-flex; flex-direction: column; align-items: flex-start; }
.fui-choice { display: inline-flex; align-items: center; gap: 10px; min-height: 32px; color: var(--fui-text); line-height: 1.4; cursor: pointer; }
.fui-choice:has(:disabled) { color: var(--fui-edge); cursor: not-allowed; }
.fui-check, .fui-radio {
  appearance: none;
  box-sizing: border-box;
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  border: 2px solid var(--fui-edge);
  border-radius: 6px;
  background: var(--fui-bg);
  cursor: inherit;
  transition: background-color 0.15s, border-color 0.15s;
}
.fui-radio { border-radius: 50%; }
.fui-check:hover, .fui-radio:hover { border-color: var(--fui-primary); }
.fui-check:focus-visible, .fui-radio:focus-visible, .fui-switch:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-check[aria-invalid="true"], .fui-group[aria-invalid="true"] .fui-radio { border-color: var(--fui-error); }
.fui-check:checked, .fui-check:indeterminate { border-color: var(--fui-primary); background: var(--fui-primary); }
.fui-check:checked::before { content: ""; box-sizing: border-box; width: 7px; height: 13px; margin-top: -3px; border: solid var(--fui-on); border-width: 0 2.5px 2.5px 0; transform: rotate(45deg); }
.fui-check:indeterminate::before { content: ""; width: 12px; height: 0; margin: 0; border: 0; border-top: 2.5px solid var(--fui-on); transform: none; }
.fui-radio:checked { border-color: var(--fui-primary); }
.fui-radio:checked::before { content: ""; width: 12px; height: 12px; border-radius: 50%; background: var(--fui-primary); }
.fui-check:disabled, .fui-radio:disabled { border-color: var(--fui-border); background: var(--fui-bg-mute); }
.fui-check:disabled::before { border-color: var(--fui-edge); }
.fui-radio:disabled::before { background: var(--fui-edge); }
.fui-group { min-width: 0; margin: 0; padding: 0; border: 0; color: var(--fui-text); }
.fui-options { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; margin-top: 6px; }
.fui-options-row { flex-flow: row wrap; gap: 4px 24px; }

.fui-switch { display: inline-flex; align-items: center; gap: 12px; min-height: 32px; padding: 0; border: 0; border-radius: 16px; background: none; color: var(--fui-text); font: inherit; line-height: 1.4; text-align: left; cursor: pointer; }
.fui-switch-track { box-sizing: border-box; flex: none; width: 46px; height: 26px; padding: 3px; border-radius: 13px; background: var(--fui-edge); transition: background-color 0.15s; }
.fui-switch-track::before { content: ""; display: block; width: 20px; height: 20px; border-radius: 50%; background: var(--fui-bg); transition: transform 0.15s; }
.fui-switch[aria-checked="true"] .fui-switch-track { background: var(--fui-primary); }
.fui-switch[aria-checked="true"] .fui-switch-track::before { transform: translateX(20px); }
.fui-switch[aria-disabled="true"] { color: var(--fui-edge); cursor: not-allowed; }
.fui-switch[aria-disabled="true"] .fui-switch-track { opacity: 0.45; }

/* Slider */

.fui-slider-head { display: flex; justify-content: space-between; gap: 16px; }
.fui-slider-value { font-size: 0.9rem; line-height: 1.4; font-variant-numeric: tabular-nums; color: var(--fui-text-2); }
.fui-slider { --filled: 0%; appearance: none; display: block; width: 100%; height: 32px; margin: 0; border-radius: 6px; background: none; cursor: pointer; }
.fui-slider:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-slider::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--fui-primary) var(--filled), var(--fui-edge) var(--filled)); }
.fui-slider::-moz-range-track { height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--fui-primary) var(--filled), var(--fui-edge) var(--filled)); }
.fui-slider::-webkit-slider-thumb { appearance: none; box-sizing: border-box; width: 24px; height: 24px; margin-top: -9px; border: 3px solid var(--fui-primary); border-radius: 50%; background: var(--fui-bg); }
.fui-slider::-moz-range-thumb { box-sizing: border-box; width: 24px; height: 24px; border: 3px solid var(--fui-primary); border-radius: 50%; background: var(--fui-bg); }
.fui-slider:disabled { opacity: 0.5; cursor: not-allowed; }

/* Alert */

.fui-alert-region { width: 100%; }
.fui-alert { position: relative; box-sizing: border-box; display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 1px solid var(--c); border-radius: var(--fui-radius); background: var(--c-soft); color: var(--fui-text); line-height: 1.5; }
.fui-alert > .fui-icon { flex: none; margin-top: 2px; color: var(--c-strong); }
.fui-alert-text { flex: 1; min-width: 0; }
.fui-alert .fui-alert-text p { margin: 0; color: var(--fui-text); }
.fui-alert .fui-alert-text .fui-alert-title { font-weight: 700; }
.fui-close { flex: none; display: grid; place-items: center; width: 28px; height: 28px; margin: -2px -4px -2px 0; padding: 0; border: 0; border-radius: 6px; background: none; color: var(--fui-text); cursor: pointer; }
.fui-close:hover { background: var(--fui-bg); }
.fui-close:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

/* Dialog */

.fui-modal::backdrop { background: rgb(0 0 0 / 0.5); }
.fui-dialog { box-sizing: border-box; width: calc(100% - 32px); max-width: 480px; max-height: calc(100% - 64px); padding: 0; border: 1px solid var(--fui-border); border-radius: 14px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 24px 64px rgb(0 0 0 / 0.3); overflow: auto; }
.fui-dialog-box { position: relative; padding: 24px; }
.fui-dialog-closable .fui-dialog-title { padding-right: 36px; }
.fui-dialog-closable > .fui-close { position: absolute; top: 20px; right: 16px; width: 36px; height: 36px; margin: 0; }
.fui-dialog-closable > .fui-close:hover { background: var(--fui-bg-mute); }
.fui-dialog .fui-dialog-title { margin: 0 0 8px; font-size: 1.25rem; line-height: 1.35; }
.fui-dialog-body { color: var(--fui-text-2); line-height: 1.6; }
.fui-dialog .fui-dialog-body > p { margin: 0; }
.fui-dialog-body > * + * { margin-top: 16px; }
.fui-dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; margin-top: 24px; }

/* Drawer */

.fui-drawer { box-sizing: border-box; padding: 0; border: 0 solid var(--fui-border); background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 0 48px rgb(0 0 0 / 0.25); overflow: auto; }
.fui-drawer-left, .fui-drawer-right { width: min(320px, calc(100% - 48px)); height: 100%; max-height: none; }
.fui-drawer-top, .fui-drawer-bottom { width: 100%; max-width: none; max-height: calc(100% - 48px); }
.fui-drawer-left { margin: 0 auto 0 0; border-right-width: 1px; --from: -100% 0; }
.fui-drawer-right { margin: 0 0 0 auto; border-left-width: 1px; --from: 100% 0; }
.fui-drawer-top { margin: 0 0 auto; border-bottom-width: 1px; --from: 0 -100%; }
.fui-drawer-bottom { margin: auto 0 0; border-top-width: 1px; --from: 0 100%; }
.fui-drawer[open] { animation: fui-slide 0.2s ease-out; }
@keyframes fui-slide { from { translate: var(--from); } }
.fui-drawer-box { box-sizing: border-box; min-height: 100%; padding: 16px 20px 24px; }
.fui-drawer-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
.fui-drawer .fui-drawer-title { margin: 0; font-size: 1.15rem; line-height: 1.35; }
.fui-drawer-head .fui-close { width: 36px; height: 36px; margin: 0 -8px 0 0; }
.fui-drawer-head .fui-close:hover { background: var(--fui-bg-mute); }
.fui-drawer-body { line-height: 1.6; }

/* Accordion */

.fui-accordion { box-sizing: border-box; width: 100%; border: 1px solid var(--fui-border); border-radius: var(--fui-radius); background: var(--fui-bg); color: var(--fui-text); }
.fui-accordion:has(+ .fui-accordion) { border-bottom-left-radius: 0; border-bottom-right-radius: 0; }
.fui-accordion + .fui-accordion { border-top: 0; border-top-left-radius: 0; border-top-right-radius: 0; }
.fui-accordion-title { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 28px; padding: 12px 16px; border-radius: inherit; font-weight: 600; line-height: 1.4; list-style: none; cursor: pointer; }
.fui-accordion-title::-webkit-details-marker { display: none; }
.fui-accordion-title::after { content: ""; flex: none; width: 8px; height: 8px; margin: 0 4px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform 0.15s; }
.fui-accordion[open] > .fui-accordion-title::after { transform: translateY(2px) rotate(225deg); }
.fui-accordion .fui-accordion-heading { margin: 0; font: inherit; color: inherit; }
.fui-accordion-title:hover { background: var(--fui-bg-mute); }
.fui-accordion-title:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-accordion-body { padding: 4px 16px 16px; color: var(--fui-text-2); line-height: 1.6; }
.fui-accordion .fui-accordion-body > p { margin: 0; }

/* Card */

.fui-card { position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 100%; max-width: 360px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); overflow: hidden; }
.fui-card:has(.fui-card-link):hover { border-color: var(--fui-primary); box-shadow: 0 4px 16px rgb(0 0 0 / 0.1); }
.fui-card-media > img, .fui-card-media > svg { display: block; width: 100%; height: auto; }
.fui-card-body { flex: 1; padding: 16px; line-height: 1.55; color: var(--fui-text-2); }
.fui-card .fui-card-body > p { margin: 8px 0 0; }
.fui-card .fui-card-title { margin: 0; font-size: 1.1rem; font-weight: 700; line-height: 1.35; color: var(--fui-text); }
.fui-card .fui-card-body > .fui-card-subtitle { margin: 2px 0 0; font-size: 0.88rem; color: var(--fui-text-2); }
.fui-card-link { color: inherit; text-decoration: none; }
.fui-card-link:hover { text-decoration: underline; }
.fui-card-link:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
/* The whole card is the link's, but not its buttons */
.fui-card-link::after { content: ""; position: absolute; inset: 0; }
.fui-card-actions { position: relative; display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px 16px; }

/* Tabs */

.fui-tabs { width: 100%; color: var(--fui-text); }
.fui-tablist { display: flex; gap: 4px; padding: 4px 4px 0; border-bottom: 1px solid var(--fui-border); overflow-x: auto; }
.fui-tab { flex: none; min-height: 42px; padding: 8px 14px; border: 0; border-bottom: 3px solid transparent; background: none; color: var(--fui-text-2); font: inherit; font-size: 0.94rem; font-weight: 600; cursor: pointer; }
.fui-tab:hover { color: var(--fui-text); border-bottom-color: var(--fui-edge); }
.fui-tab[aria-selected="true"] { border-bottom-color: var(--fui-primary); color: var(--fui-primary-strong); }
.fui-tab:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; border-radius: 6px; }
.fui-tabpanel { padding: 16px 4px; line-height: 1.6; }
.fui-tabpanel:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; border-radius: 6px; }
.fui-tabs .fui-tabpanel > p { margin: 0; }

/* What opens over the page: Menu, Tooltip, Autocomplete. Its place is set by float(). */

.fui-floating { position: fixed; inset: auto; z-index: 1000; box-sizing: border-box; width: max-content; margin: 0; overflow: auto; }
.fui-floating[hidden] { display: none; }
.fui-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Menu */

.fui-menu-host { display: inline-block; }
.fui-button-icon { width: 40px; padding: 0; }
.fui-button-icon.fui-button-small { width: 32px; }
.fui-button-icon.fui-button-large { width: 48px; }
.fui-menu-button::after { content: ""; flex: none; width: 7px; height: 7px; margin: 0 2px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); }
.fui-menu { min-width: 180px; padding: 6px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 8px 28px rgb(0 0 0 / 0.18); }
.fui-menu-item { box-sizing: border-box; display: flex; align-items: center; gap: 10px; width: 100%; min-height: 38px; padding: 7px 12px; border: 0; border-radius: var(--fui-radius); background: none; color: var(--fui-text); font: inherit; font-size: 0.94rem; line-height: 1.4; text-align: start; text-decoration: none; cursor: pointer; }
.fui-menu-item:hover { background: var(--fui-bg-mute); }
.fui-menu-item:focus-visible { background: var(--fui-bg-mute); outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-menu-item-error { color: var(--fui-error-strong); }
.fui-menu-item-error:hover { background: var(--fui-error-soft); }
.fui-menu-item[aria-disabled="true"] { background: none; color: var(--fui-edge); cursor: not-allowed; }

/* Tooltip */

.fui-tooltip-host { display: contents; }
.fui-tooltip { padding: 6px; border: 0; background: none; animation: fui-appear 0.12s 0.3s both; }
.fui-tooltip-host:focus-within .fui-tooltip { animation-delay: 0s; }
.fui-tooltip-text { display: block; max-width: 280px; padding: 5px 10px; border-radius: 6px; background: var(--fui-neutral-strong); color: var(--fui-on); font-size: 0.85rem; font-weight: 500; line-height: 1.45; }
@keyframes fui-appear { from { opacity: 0; } }

/* Autocomplete */

.fui-list-box { padding: 6px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 8px 28px rgb(0 0 0 / 0.18); }
.fui-option { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 38px; box-sizing: border-box; padding: 7px 12px; border-radius: var(--fui-radius); font-size: 0.94rem; line-height: 1.4; cursor: pointer; }
.fui-option:hover { background: var(--fui-bg-mute); }
.fui-option-at { background: var(--fui-bg-mute); outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-option[aria-selected="true"] { color: var(--fui-primary-strong); font-weight: 600; }
.fui-option[aria-selected="true"]::after { content: ""; flex: none; box-sizing: border-box; width: 7px; height: 12px; margin: -3px 2px 0 0; border: solid currentColor; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.fui-option[aria-disabled="true"] { background: none; color: var(--fui-edge); cursor: not-allowed; }
.fui-list-empty { padding: 9px 12px; color: var(--fui-text-2); font-size: 0.94rem; }

/* Snackbar: dark in light mode and light in dark mode, like a tooltip */

.fui-snackbar { position: fixed; inset: auto 0 24px; z-index: 1000; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; width: max-content; max-width: min(560px, calc(100% - 32px)); margin: 0 auto; padding: 8px 10px 8px 18px; border: 1px solid transparent; border-radius: 10px; background: var(--fui-neutral-strong); color: var(--fui-on); box-shadow: 0 8px 28px rgb(0 0 0 / 0.28); font-size: 0.94rem; line-height: 1.45; animation: fui-rise 0.18s ease-out; }
@keyframes fui-rise { from { opacity: 0; translate: 0 12px; } }
.fui-snackbar .fui-snackbar-text { flex: 1 1 auto; margin: 0; padding: 5px 8px 5px 0; color: inherit; }
.fui-snackbar-action { min-height: 32px; padding: 4px 12px; border: 1px solid currentColor; border-radius: 6px; background: none; color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
.fui-snackbar-action:hover { text-decoration: underline; }
.fui-snackbar .fui-close { width: 32px; height: 32px; margin: 0; color: inherit; }
.fui-snackbar .fui-close:hover { background: none; outline: 1px solid currentColor; }
.fui-snackbar-action:focus-visible, .fui-snackbar .fui-close:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

/* Progress */

.fui-progress { --part: var(--fui-primary); appearance: none; display: block; width: 100%; height: 8px; margin-top: 8px; border: 0; border-radius: 4px; background: var(--fui-border); color: var(--part); overflow: hidden; }
.fui-progress::-webkit-progress-bar { background: none; }
.fui-progress::-webkit-progress-value { border-radius: 4px; background: var(--part); transition: width 0.2s; }
.fui-progress::-moz-progress-bar { border-radius: 4px; background: var(--part); }
.fui-progress:indeterminate { background: linear-gradient(90deg, transparent, var(--part), transparent) 0 0 / 40% 100% no-repeat, var(--fui-border); animation: fui-pass 1.4s linear infinite; }
.fui-progress:indeterminate::-webkit-progress-value { background: none; }
.fui-progress:indeterminate::-moz-progress-bar { background: none; }
@keyframes fui-pass { from { background-position: -70% 0, 0 0; } to { background-position: 170% 0, 0 0; } }
.fui-progress-round { display: inline-flex; align-items: center; gap: 12px; color: var(--fui-text); }
.fui-progress-ring { flex: none; width: 36px; height: 36px; }
.fui-progress-ring svg { display: block; transform: rotate(-90deg); }
.fui-progress-track { stroke: var(--fui-border); }
.fui-progress-part { stroke: var(--fui-primary); transition: stroke-dasharray 0.2s; }
.fui-progress-ring:not([aria-valuenow]) { animation: fui-spin 1s linear infinite; }

/* Chip, Badge, Avatar */

.fui-chip { box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 30px; padding: 3px 12px; border-radius: 15px; background: var(--c-soft); color: var(--c-strong); font-size: 0.88rem; font-weight: 600; line-height: 1.4; }
.fui-chip-with-button { padding-right: 3px; }
.fui-chip-remove { flex: none; display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; background: none; color: inherit; cursor: pointer; }
.fui-chip-remove .fui-icon { width: 14px; height: 14px; stroke-width: 2.5; }
.fui-chip-remove:hover { background: var(--c-strong); color: var(--fui-on); }
.fui-chip-remove:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

.fui-badge-host { position: relative; display: inline-flex; }
.fui-badge { position: absolute; top: -8px; left: calc(100% - 12px); z-index: 1; box-sizing: border-box; min-width: 20px; min-height: 20px; padding: 1px 6px; border-radius: 10px; background: var(--c); color: var(--fui-on); box-shadow: 0 0 0 2px var(--fui-bg); font-size: 0.75rem; font-weight: 700; line-height: 1.5; text-align: center; font-variant-numeric: tabular-nums; pointer-events: none; }
.fui-badge-dot { top: -3px; left: calc(100% - 10px); min-width: 12px; min-height: 12px; padding: 0; }

.fui-avatar { flex: none; display: inline-block; width: 2.5rem; height: 2.5rem; border-radius: 50%; background: var(--c-soft); color: var(--c-strong); font-size: 0.94rem; font-weight: 700; line-height: 1; overflow: hidden; vertical-align: middle; }
.fui-avatar-small { width: 1.75rem; height: 1.75rem; font-size: 0.69rem; }
.fui-avatar-large { width: 4rem; height: 4rem; font-size: 1.44rem; }
.fui-avatar-letters { display: grid; place-items: center; width: 100%; height: 100%; }
.fui-avatar-picture { display: block; width: 100%; height: 100%; object-fit: cover; }

/* Breadcrumbs, Pagination */

.fui-breadcrumbs > ol, .fui-pagination > ul { display: flex; flex-wrap: wrap; align-items: center; margin: 0; padding: 0; list-style: none; }
.fui-breadcrumbs { color: var(--fui-text); font-size: 0.94rem; line-height: 1.5; }
.fui-breadcrumbs li { display: flex; align-items: center; }
.fui-breadcrumbs li + li::before { content: ""; flex: none; width: 6px; height: 6px; margin: 0 11px 0 8px; border: solid var(--fui-edge); border-width: 1.5px 1.5px 0 0; transform: rotate(45deg); }
.fui-breadcrumb { padding: 2px 0; color: var(--fui-text-2); text-decoration: underline; text-decoration-color: var(--fui-edge); text-underline-offset: 3px; }
.fui-breadcrumb:hover { color: var(--fui-primary-strong); text-decoration-color: currentColor; }
.fui-breadcrumb:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; border-radius: 4px; }
.fui-breadcrumbs [aria-current] { font-weight: 600; }

.fui-pagination { position: relative; }
.fui-pagination > ul { justify-content: center; gap: 4px; }
.fui-page, .fui-page-gap { box-sizing: border-box; display: grid; place-items: center; min-width: 38px; min-height: 38px; padding: 4px 8px; font: inherit; font-size: 0.94rem; line-height: 1.4; font-variant-numeric: tabular-nums; color: var(--fui-text); }
.fui-page { border: 1px solid transparent; border-radius: var(--fui-radius); background: none; cursor: pointer; }
.fui-page { position: relative; }
.fui-page:hover { background: var(--fui-bg-mute); }
.fui-page:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 1px; }
.fui-page[aria-current] { border-color: var(--fui-primary); background: var(--fui-primary-soft); color: var(--fui-primary-strong); font-weight: 700; }
.fui-page[aria-disabled="true"] { background: none; color: var(--fui-edge); cursor: not-allowed; }

@media (max-width: 480px) {
  .fui-pagination > ul { gap: 1px; }
  .fui-page, .fui-page-gap { min-width: 26px; padding: 4px 1px; }
}

/* Table */

.fui-table-box { position: relative; box-sizing: border-box; width: 100%; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); overflow-x: auto; }
.fui-table-box:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-table { width: 100%; border-collapse: collapse; color: var(--fui-text); font-size: 0.94rem; line-height: 1.5; }
.fui-table .fui-table-caption { padding: 14px 16px 10px; font-size: 1.05rem; font-weight: 700; text-align: start; }
.fui-table th, .fui-table td { padding: 11px 16px; border: 0; border-top: 1px solid var(--fui-border); background: none; vertical-align: middle; }
.fui-table thead th { background: var(--fui-bg-mute); color: var(--fui-text-2); font-size: 0.86rem; font-weight: 600; white-space: nowrap; }
.fui-table tbody th { font-size: inherit; font-weight: 600; }
.fui-table .fui-cell-start { text-align: start; }
.fui-table .fui-cell-end { text-align: end; font-variant-numeric: tabular-nums; }
.fui-table .fui-table-empty { padding: 28px 16px; color: var(--fui-text-2); text-align: center; }
.fui-table-sort { display: inline-flex; vertical-align: middle; align-items: center; gap: 6px; min-height: 28px; margin: -4px -6px; padding: 2px 6px; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; cursor: pointer; }
.fui-table-sort:hover { color: var(--fui-text); }
.fui-table-sort:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-cell-end .fui-table-sort { flex-direction: row-reverse; }
/* Up, down, or both while the table is sorted by something else */
.fui-table-arrow { flex: none; display: grid; gap: 2px; width: 8px; }
.fui-table-arrow::before, .fui-table-arrow::after { content: ""; border: 4px solid transparent; border-top-width: 0; border-bottom: 5px solid currentColor; }
.fui-table-arrow::after { transform: scaleY(-1); }
th[aria-sort="none"] .fui-table-arrow { opacity: 0.55; }
th[aria-sort="ascending"] .fui-table-arrow::after, th[aria-sort="descending"] .fui-table-arrow::before { visibility: hidden; }
th[aria-sort="ascending"] .fui-table-sort, th[aria-sort="descending"] .fui-table-sort { color: var(--fui-primary-strong); }

/* Number Field: one box of a button, the number and a button */

.fui-number { display: flex; max-width: 200px; margin-top: 6px; }
.fui-number .fui-number-input { flex: 1; min-width: 0; margin: 0; border-radius: 0; text-align: center; font-variant-numeric: tabular-nums; appearance: textfield; }
.fui-number-input:focus-visible { position: relative; z-index: 1; }
.fui-number-input::-webkit-inner-spin-button, .fui-number-input::-webkit-outer-spin-button { appearance: none; margin: 0; }
.fui-number-step { flex: none; box-sizing: border-box; display: grid; place-items: center; width: 42px; padding: 0; border: 1px solid var(--fui-edge); background: var(--fui-bg); color: var(--fui-text); cursor: pointer; }
.fui-number-step:first-child { border-inline-end: 0; border-start-start-radius: var(--fui-radius); border-end-start-radius: var(--fui-radius); }
.fui-number-step:last-child { border-inline-start: 0; border-start-end-radius: var(--fui-radius); border-end-end-radius: var(--fui-radius); }
.fui-number-step:hover { background: var(--fui-bg-mute); }
.fui-number-step:focus-visible { position: relative; z-index: 1; outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-number-step:disabled, .fui-number-step[aria-disabled="true"] { background: var(--fui-bg-mute); color: var(--fui-edge); cursor: not-allowed; }
.fui-number-step:disabled { border-color: var(--fui-border); }

/* Toggle Button: filled while it is on, which doesn't need an eye for colors */

.fui-toggle { position: relative; border-color: var(--fui-edge); background: transparent; color: var(--fui-text); }
.fui-toggle:hover { background: var(--fui-bg-mute); }
.fui-toggle[aria-pressed="true"], .fui-toggle:has(:checked) { border-color: var(--fui-primary); background: var(--fui-primary); color: var(--fui-on); }
.fui-toggle[aria-pressed="true"]:hover, .fui-toggle:has(:checked):hover { border-color: var(--fui-primary-strong); background: var(--fui-primary-strong); }
.fui-toggle:disabled, .fui-toggle:has(:disabled) { border-color: var(--fui-border); background: transparent; color: var(--fui-edge); cursor: not-allowed; }
.fui-toggle[aria-pressed="true"]:disabled, .fui-toggle:has(:checked:disabled) { border-color: var(--fui-edge); background: var(--fui-bg-mute); }
.fui-toggle-label { margin-bottom: 6px; }
.fui-toggles { display: inline-flex; flex-wrap: wrap; }
.fui-toggles > .fui-toggle { border-radius: 0; }
.fui-toggles > .fui-toggle + .fui-toggle { margin-inline-start: -1px; }
.fui-toggles > .fui-toggle:first-child { border-start-start-radius: var(--fui-radius); border-end-start-radius: var(--fui-radius); }
.fui-toggles > .fui-toggle:last-child { border-start-end-radius: var(--fui-radius); border-end-end-radius: var(--fui-radius); }
/* Over all of its button, so that a finger that looks for it finds it there */
.fui-toggle-radio { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.fui-toggle:has(:focus-visible) { z-index: 1; outline: 2px solid var(--fui-primary); outline-offset: 2px; }

/* List */

/* An empty bullet and not none: without bullets, Safari no longer says that it is a list */
.fui-list { box-sizing: border-box; width: 100%; margin: 0; padding: 0; list-style: ""; color: var(--fui-text); line-height: 1.45; }
.fui-item { display: flex; align-items: center; gap: 8px; }
.fui-list-lines > .fui-item + .fui-item { border-top: 1px solid var(--fui-border); }
.fui-item-body { box-sizing: border-box; flex: 1; display: flex; align-items: center; gap: 14px; min-width: 0; min-height: 44px; padding: 8px 12px; color: inherit; font: inherit; line-height: inherit; text-align: start; text-decoration: none; }
.fui-item-press { border: 0; border-radius: var(--fui-radius); background: none; cursor: pointer; }
.fui-item-press:hover { background: var(--fui-bg-mute); }
.fui-item-press:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-item-press[aria-current] { background: var(--fui-primary-soft); color: var(--fui-primary-strong); }
.fui-item-press[aria-current] .fui-item-label { font-weight: 700; }
.fui-item-press:disabled { background: none; color: var(--fui-edge); cursor: not-allowed; }
.fui-item-start { flex: none; display: grid; place-items: center; }
.fui-item-words { flex: 1; display: grid; min-width: 0; overflow-wrap: anywhere; }
.fui-item-label { font-weight: 500; }
.fui-item-text { color: var(--fui-text-2); font-size: 0.88rem; }
.fui-item-press:disabled .fui-item-text { color: inherit; }
.fui-item-end { flex: none; display: flex; align-items: center; gap: 8px; padding-inline-end: 12px; }

/* Divider */

.fui-divider { box-sizing: border-box; width: 100%; height: 0; margin: 16px 0; border: 0; border-top: 1px solid var(--fui-border); color: var(--fui-text-2); }
.fui-divider-vertical { align-self: stretch; width: 0; height: auto; min-height: 1em; margin: 0 4px; border-top: 0; border-left: 1px solid var(--fui-border); }
.fui-divider-words { display: flex; align-items: center; gap: 14px; height: auto; border: 0; font-size: 0.9rem; line-height: 1.4; }
.fui-divider-words::before, .fui-divider-words::after { content: ""; flex: 1; min-width: 16px; border-top: 1px solid var(--fui-border); }
.fui-divider-vertical.fui-divider-words { flex-direction: column; gap: 6px; width: auto; }
.fui-divider-vertical.fui-divider-words::before, .fui-divider-vertical.fui-divider-words::after { min-width: 0; min-height: 8px; border-top: 0; border-left: 1px solid var(--fui-border); }

/* Skeleton */

.fui-skeleton { width: 100%; }
.fui-bones { display: grid; gap: 12px; animation: fui-breathe 1.8s ease-in-out infinite; }
@keyframes fui-breathe { 50% { opacity: 0.5; } }
.fui-bone { border-radius: 6px; background: var(--fui-border); }
.fui-bone-line { height: 0.8rem; }
.fui-bone-line:last-child:not(:first-child) { width: 60%; }
.fui-bone-title { width: 45%; height: 1.2rem; }
.fui-bone-round { flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; }
.fui-bone-picture { height: 10rem; border-radius: 12px; }
.fui-bones-row { display: flex; align-items: center; gap: 14px; padding: 2px 12px; }
.fui-bones-words { flex: 1; display: grid; gap: 10px; }
.fui-bones-card { max-width: 360px; }
.fui-bones-card > .fui-bones-words { padding: 4px 16px 16px; }

/* Link */

/* The padding makes it high enough to press, and doesn't move the lines around it */
.fui-link { padding: 4px 0; border-radius: 4px; color: var(--c-strong); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.fui-link:hover { text-decoration-thickness: 2px; }
.fui-link:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-link > .fui-icon { width: 0.9em; height: 0.9em; margin-inline-start: 3px; vertical-align: -0.08em; }

/* Stepper */

.fui-stepper { position: relative; container-type: inline-size; width: 100%; color: var(--fui-text); }
.fui-steps { display: flex; margin: 0; padding: 0; list-style: none; }
.fui-step { position: relative; flex: 1 1 0; min-width: 0; }
.fui-step-body { position: relative; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 8px; width: 100%; padding: 4px; border: 0; border-radius: var(--fui-radius); background: none; color: inherit; font: inherit; line-height: 1.35; text-align: center; }
button.fui-step-body { cursor: pointer; }
button.fui-step-body[aria-disabled="true"] { cursor: default; }
button.fui-step-body:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-step-done button.fui-step-body:hover .fui-step-label { text-decoration: underline; text-underline-offset: 3px; }
.fui-step-mark { flex: none; box-sizing: border-box; display: grid; place-items: center; width: 2rem; height: 2rem; border: 2px solid var(--fui-edge); border-radius: 50%; background: var(--fui-bg); color: var(--fui-text-2); font-size: 0.9rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.fui-step-mark > .fui-icon { display: none; width: 1.15rem; height: 1.15rem; stroke-width: 3; }
.fui-step-done .fui-step-mark > .fui-icon { display: block; }
.fui-step-done .fui-step-number { display: none; }
.fui-step-done .fui-step-mark { border-color: var(--fui-primary); color: var(--fui-primary-strong); }
.fui-step-body[aria-current] .fui-step-mark { border-color: var(--fui-primary); background: var(--fui-primary); color: var(--fui-on); }
.fui-step-words { display: grid; min-width: 0; overflow-wrap: anywhere; }
.fui-step-label { font-size: 0.92rem; font-weight: 500; color: var(--fui-text-2); }
.fui-step-done .fui-step-label { color: var(--fui-text); }
.fui-step-body[aria-current] .fui-step-label { font-weight: 700; color: var(--fui-text); }
.fui-step-text { font-size: 0.84rem; color: var(--fui-text-2); }
/* The line to the step before */
.fui-step + .fui-step::before { content: ""; position: absolute; top: calc(4px + 1rem - 1px); inset-inline: calc(-50% + 1rem + 8px) calc(50% + 1rem + 8px); height: 2px; background: var(--fui-border); }
.fui-step-done + .fui-step::before { background: var(--fui-primary); }
.fui-stepper-vertical .fui-steps { flex-direction: column; gap: 20px; }
.fui-stepper-vertical .fui-step { flex: none; }
.fui-stepper-vertical .fui-step-body { flex-direction: row; gap: 12px; text-align: start; }
.fui-stepper-vertical .fui-step + .fui-step::before { top: -20px; inset-inline: calc(4px + 1rem - 1px) auto; width: 2px; height: 20px; }
/* Where the words have no room next to each other */
@container (max-width: 440px) {
  .fui-steps { flex-direction: column; gap: 20px; }
  .fui-step { flex: none; }
  .fui-step-body { flex-direction: row; gap: 12px; text-align: start; }
  .fui-step + .fui-step::before { top: -20px; inset-inline: calc(4px + 1rem - 1px) auto; width: 2px; height: 20px; }
}

/* App Bar */

.fui-bar { box-sizing: border-box; container-type: inline-size; width: 100%; border-bottom: 1px solid var(--fui-border); background: var(--fui-bg); color: var(--fui-text); }
.fui-bar-sticky { position: sticky; top: 0; z-index: 100; }
/* What the focus or a link goes to isn't under it */
:where(html:has(.fui-bar-sticky)) { scroll-padding-top: 5rem; }
.fui-bar-row { display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 8px 20px; box-sizing: border-box; }
.fui-bar-title { display: inline-flex; align-items: center; gap: 10px; min-height: 32px; border-radius: 6px; color: var(--fui-text); font-size: 1.1rem; font-weight: 700; line-height: 1.3; text-decoration: none; }
.fui-bar-links > ul, .fui-bar-pages > ul { display: flex; margin: 0; padding: 0; list-style: none; }
.fui-bar-links { margin-inline-start: 12px; }
.fui-bar-links > ul { gap: 4px; }
.fui-bar-pages > ul { flex-direction: column; gap: 2px; margin: 0 -10px; }
.fui-bar-link { box-sizing: border-box; display: flex; align-items: center; min-height: 40px; padding: 6px 12px; border-radius: var(--fui-radius); color: var(--fui-text-2); font-size: 0.95rem; font-weight: 600; line-height: 1.4; text-decoration: none; }
.fui-bar-link:hover { background: var(--fui-bg-mute); color: var(--fui-text); }
.fui-bar-link[aria-current] { color: var(--fui-primary-strong); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 7px; }
.fui-bar-title:focus-visible, .fui-bar-link:focus-visible, .fui-bar-menu:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-bar-actions { display: flex; align-items: center; gap: 8px; margin-inline-start: auto; }
.fui-bar-menu { flex: none; display: none; place-items: center; width: 44px; height: 44px; margin-inline-start: -8px; padding: 0; border: 0; border-radius: var(--fui-radius); background: none; color: var(--fui-text); cursor: pointer; }
.fui-bar-menu:hover { background: var(--fui-bg-mute); }
@container (max-width: 600px) {
  .fui-bar-menu { display: grid; }
  .fui-bar-row { gap: 6px; padding: 8px 12px; }
  .fui-bar-actions { gap: 4px; }
  .fui-bar-row > .fui-bar-links { display: none; }
}

/* Date Field */

/* Safari on a phone makes an empty one flat, and puts its text in the middle */
.fui-date { min-width: 0; text-align: start; }
.fui-date::-webkit-date-and-time-value { min-height: 1.5em; text-align: start; }
.fui-date::-webkit-calendar-picker-indicator { box-sizing: border-box; width: 24px; height: 24px; padding: 3px; border-radius: 4px; cursor: pointer; }
.fui-date::-webkit-calendar-picker-indicator:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

/* Rating: a star is an outline until it is filled, which doesn't need an eye for colors */

.fui-rating { display: inline-flex; flex-wrap: wrap; margin: 4px 0 0 -4px; }
.fui-rate { position: relative; box-sizing: border-box; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: var(--fui-radius); cursor: pointer; }
.fui-star-shape { display: block; width: 1.75rem; height: 1.75rem; fill: none; }
/* On the star and not around it: its hidden words would have that color too */
.fui-rate > .fui-star-shape { color: var(--fui-edge); }
.fui-rate-on > .fui-star-shape { color: var(--fui-rating); fill: currentColor; }
/* Up to the one under the pointer */
.fui-rate:is(:hover, :has(~ .fui-rate:hover)) > .fui-star-shape { color: var(--fui-rating); }
.fui-rate:has(:focus-visible) { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-group[aria-invalid="true"] .fui-rate > .fui-star-shape { color: var(--fui-error); }
.fui-rate:has(:disabled) { cursor: not-allowed; }
.fui-rate:has(:disabled) > .fui-star-shape { color: var(--fui-edge); }
.fui-stars { position: relative; display: inline-block; vertical-align: -0.2em; color: var(--fui-rating); line-height: 0; }
.fui-stars-all, .fui-stars-on { display: inline-flex; }
.fui-stars .fui-star-shape { flex: none; width: 1.2em; height: 1.2em; }
.fui-stars-on { position: absolute; inset-block: 0; inset-inline-start: 0; width: var(--filled); overflow: hidden; }
.fui-stars-on > .fui-star-shape { fill: currentColor; }

/* File Field */

.fui-drop { position: relative; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px; min-height: 84px; margin-top: 6px; padding: 16px; border: 2px dashed var(--fui-edge); border-radius: var(--fui-radius); background: var(--fui-bg); color: var(--fui-text); font-size: 0.94rem; line-height: 1.4; text-align: center; }
.fui-drop > .fui-icon { flex: none; color: var(--fui-primary); }
.fui-drop:hover { border-color: var(--fui-primary); background: var(--fui-primary-soft); }
.fui-drop:has(:focus-visible) { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-drop:has([aria-invalid="true"]) { border-color: var(--fui-error); }
.fui-drop:has(:disabled) { border-color: var(--fui-border); background: var(--fui-bg-mute); color: var(--fui-edge); }
.fui-drop:has(:disabled) > .fui-icon { color: inherit; }
.fui-drop-field { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.fui-drop-field:disabled { cursor: not-allowed; }
.fui-field .fui-files { margin: 8px 0 0; padding: 0; list-style: ""; }
.fui-files[hidden] { display: none; }
.fui-file { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 4px 4px 4px 12px; font-size: 0.94rem; line-height: 1.4; }
.fui-file + .fui-file { border-top: 1px solid var(--fui-border); }
.fui-file-name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.fui-file-size { flex: none; color: var(--fui-text-2); font-size: 0.88rem; font-variant-numeric: tabular-nums; }
.fui-file .fui-close { width: 32px; height: 32px; margin: 0; }
.fui-file .fui-close:hover { background: var(--fui-bg-mute); }
.fui-file .fui-close:disabled { color: var(--fui-edge); cursor: not-allowed; }

/* Popover */

.fui-popover { padding: 16px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 8px 28px rgb(0 0 0 / 0.18); line-height: 1.55; }
.fui-popover:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
/* Not on the box: float() sets how wide that may be */
.fui-popover-body { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; min-width: 168px; max-width: 320px; }
.fui-popover-body > :where(p) { margin: 0; }

/* Timeline */

.fui-timeline { box-sizing: border-box; width: 100%; margin: 0; padding: 0; list-style: ""; color: var(--fui-text); line-height: 1.45; }
.fui-event { position: relative; display: flex; gap: 14px; padding-bottom: 24px; }
.fui-event:last-child { padding-bottom: 0; }
/* The line to the next one */
.fui-event:not(:last-child)::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: calc(1rem - 1px); width: 2px; background: var(--fui-border); }
.fui-event-dot { position: relative; flex: none; box-sizing: border-box; display: grid; place-items: center; width: 2rem; height: 1.45rem; }
.fui-event-dot:not(.fui-event-icon)::before { content: ""; box-sizing: border-box; width: 14px; height: 14px; border: 3px solid var(--c); border-radius: 50%; background: var(--fui-bg); box-shadow: 0 0 0 4px var(--fui-bg); }
.fui-event-icon { height: 2rem; border-radius: 50%; background: var(--c-soft); color: var(--c-strong); box-shadow: 0 0 0 4px var(--fui-bg); }
.fui-event-icon > svg { width: 1.1rem; height: 1.1rem; }
.fui-event-body { display: grid; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
.fui-event-icon + .fui-event-body { padding-top: 0.27rem; }
.fui-event-label { font-weight: 600; }
.fui-event-text { color: var(--fui-text-2); font-size: 0.9rem; }
.fui-event-more { margin-top: 8px; }

/* Tree View */

.fui-tree { box-sizing: border-box; width: 100%; margin: 0; padding: 0; list-style: none; color: var(--fui-text); line-height: 1.4; }
.fui-tree-item { --level: 0; box-sizing: border-box; display: flex; align-items: center; gap: 6px; min-height: 36px; padding: 5px 12px; padding-inline-start: calc(8px + var(--level) * 1.25rem); border-radius: var(--fui-radius); font-size: 0.94rem; cursor: pointer; }
.fui-tree-item[hidden] { display: none; }
.fui-tree-item:hover { background: var(--fui-bg-mute); }
.fui-tree-item[aria-selected="true"] { background: var(--fui-primary-soft); color: var(--fui-primary-strong); font-weight: 700; }
.fui-tree-item:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-tree-arrow { flex: none; display: grid; place-items: center; width: 20px; height: 20px; transition: transform 0.15s; }
.fui-tree-arrow > .fui-icon { width: 18px; height: 18px; }
.fui-tree-item:dir(rtl) > .fui-tree-arrow { transform: rotate(180deg); }
.fui-tree-item[aria-expanded="true"] > .fui-tree-arrow { transform: rotate(90deg); }
.fui-tree-icon { flex: none; display: grid; place-items: center; }
.fui-tree-label { min-width: 0; overflow-wrap: anywhere; }

/* Bottom Navigation */

.fui-bottom { box-sizing: border-box; width: 100%; padding-bottom: env(safe-area-inset-bottom); border-top: 1px solid var(--fui-border); background: var(--fui-bg); color: var(--fui-text); }
.fui-bottom-sticky { position: sticky; bottom: 0; z-index: 100; }
/* What the focus goes to isn't under it, and a Snackbar is above it */
:where(html:has(.fui-bottom-sticky)) { scroll-padding-bottom: 6rem; }
html:has(.fui-bottom-sticky) .fui-snackbar { bottom: calc(5.5rem + env(safe-area-inset-bottom)); }
.fui-bottom .fui-bottom-links { display: flex; justify-content: center; margin: 0; padding: 0 4px; list-style: none; }
.fui-bottom-links > li { flex: 1 1 0; min-width: 0; max-width: 10rem; }
.fui-bottom-link { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 60px; padding: 7px 2px; border-radius: var(--fui-radius); color: var(--fui-text-2); font-size: 0.8rem; font-weight: 600; line-height: 1.35; text-align: center; text-decoration: none; }
.fui-bottom-icon { display: grid; place-items: center; width: 56px; max-width: 100%; height: 28px; border-radius: 14px; }
.fui-bottom-label { max-width: 100%; overflow-wrap: anywhere; }
.fui-bottom-link:hover { color: var(--fui-text); }
.fui-bottom-link:hover .fui-bottom-icon { background: var(--fui-bg-mute); }
.fui-bottom-link[aria-current] { color: var(--fui-primary-strong); font-weight: 700; }
.fui-bottom-link[aria-current] .fui-bottom-icon { background: var(--fui-primary); color: var(--fui-on); }
.fui-bottom-link:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }

@media (prefers-reduced-motion: reduce) {
  .fui-button, .fui-input, .fui-check, .fui-radio, .fui-switch-track, .fui-switch-track::before, .fui-accordion-title::after, .fui-tree-arrow { transition: none; }
  .fui-spinner, .fui-progress:indeterminate, .fui-progress-ring:not([aria-valuenow]) { animation-duration: 3s; }
  .fui-progress-part, .fui-progress::-webkit-progress-value { transition: none; }
  .fui-drawer[open], .fui-snackbar, .fui-bones { animation: none; }
}

/* Windows' high contrast takes backgrounds away: draw what they showed */
@media (forced-colors: active) {
  .fui-button { border-color: ButtonText; }
  .fui-check:checked, .fui-check:indeterminate, .fui-radio:checked { border-color: Highlight; }
  .fui-radio:checked::before { background: Highlight; forced-color-adjust: none; }
  .fui-switch-track { border: 1px solid ButtonText; padding: 2px; }
  .fui-switch-track::before { background: ButtonText; forced-color-adjust: none; }
  .fui-switch[aria-checked="true"] .fui-switch-track::before { background: Highlight; }
  .fui-slider::-webkit-slider-runnable-track { border: 1px solid ButtonText; }
  .fui-slider::-moz-range-track { border: 1px solid ButtonText; }
  .fui-tab[aria-selected="true"] { border-bottom-color: Highlight; }
  .fui-progress { border: 1px solid CanvasText; --part: Highlight; forced-color-adjust: none; }
  .fui-chip, .fui-badge, .fui-avatar { border: 1px solid CanvasText; }
  .fui-page[aria-current] { border-color: Highlight; }
  .fui-tooltip-text, .fui-snackbar { border: 1px solid CanvasText; }
  .fui-menu-item[aria-disabled="true"], .fui-option[aria-disabled="true"], .fui-page[aria-disabled="true"], .fui-switch[aria-disabled="true"], .fui-choice:has(:disabled) { color: GrayText; }
  .fui-button:disabled, .fui-page[aria-disabled="true"], .fui-input:disabled, .fui-check:disabled, .fui-radio:disabled { border-color: GrayText; }
  /* A transparent border gets a color here: shapes cut from borders become boxes, and every tab looks chosen */
  .fui-spinner, .fui-table-arrow { forced-color-adjust: none; color: CanvasText; }
  .fui-spinner { color: ButtonText; }
  .fui-tab { border-bottom-color: Canvas; }
  .fui-page:not([aria-current]) { border-color: Canvas; }
  .fui-page[aria-current] { outline: 1px solid Highlight; }
  .fui-page:focus-visible { outline: 2px solid Highlight; }
  /* Fields lose the arrow drawn on their background */
  .fui-select { appearance: auto; }
  .fui-combo { forced-color-adjust: none; border-color: ButtonText; background-color: Canvas; color: CanvasText; }
  .fui-combo:focus-visible { border-color: Highlight; outline-color: Highlight; }
  .fui-combo:disabled { border-color: GrayText; color: GrayText; }
  .fui-input[aria-invalid="true"], .fui-check[aria-invalid="true"] { border-width: 3px; }
  .fui-slider { forced-color-adjust: none; --fui-primary: Highlight; --fui-edge: Canvas; --fui-bg: Canvas; }
  .fui-slider:disabled { --fui-primary: GrayText; opacity: 1; }
  .fui-progress-round { --fui-primary: Highlight; --fui-border: Canvas; }
  .fui-badge-dot { forced-color-adjust: none; background: Highlight; }
  .fui-toggle { border-color: ButtonText; }
  .fui-toggle[aria-pressed="true"], .fui-toggle:has(:checked) { forced-color-adjust: none; border-color: Highlight; background: Highlight; color: HighlightText; }
  .fui-toggle:has(:focus-visible) { outline-color: CanvasText; }
  .fui-toggle:disabled, .fui-toggle:has(:disabled) { border-color: GrayText; color: GrayText; }
  .fui-number-step[aria-disabled="true"] { color: GrayText; }
  .fui-item-press[aria-current] { outline: 1px solid Highlight; outline-offset: -1px; }
  .fui-item-press:focus-visible { outline: 2px solid Highlight; }
  .fui-bone { border: 1px solid GrayText; }
  .fui-step-body[aria-current] .fui-step-mark { forced-color-adjust: none; border-color: Highlight; background: Highlight; color: HighlightText; }
  .fui-step + .fui-step::before, .fui-event:not(:last-child)::before { background: CanvasText; }
  .fui-rate > .fui-star-shape { color: CanvasText; }
  .fui-rate:has(:disabled) > .fui-star-shape { color: GrayText; }
  .fui-rate:has(:focus-visible), .fui-drop:has(:focus-visible) { outline-color: Highlight; }
  .fui-drop:has([aria-invalid="true"]) { border-style: solid; border-width: 3px; }
  .fui-drop:has(:disabled), .fui-file .fui-close:disabled { border-color: GrayText; color: GrayText; }
  .fui-event-icon { border: 1px solid CanvasText; }
  .fui-tree-item[aria-selected="true"] { outline: 1px solid Highlight; outline-offset: -1px; }
  .fui-tree-item:focus-visible { outline: 3px solid Highlight; outline-offset: -3px; }
  .fui-bottom-link[aria-current] .fui-bottom-icon { forced-color-adjust: none; background: Highlight; color: HighlightText; }
}

/* A finger, or a hand that isn't steady, needs more than a mouse does */
@media (pointer: coarse) {
  .fui-button, .fui-button-small, .fui-input, .fui-choice, .fui-switch, .fui-menu-item, .fui-option, .fui-page, .fui-page-gap, .fui-tab, .fui-table-sort, .fui-snackbar-action, .fui-bar-link, .fui-bar-title, .fui-step-body, .fui-tree-item { min-height: 44px; }
  .fui-button-icon, .fui-button-icon.fui-button-small { width: 44px; }
  .fui-slider { height: 44px; }
  .fui-number-step { width: 48px; }
  .fui-rate { width: 2.75rem; height: 2.75rem; min-width: 44px; min-height: 44px; }
  .fui-file .fui-close { width: 44px; height: 44px; }
  .fui-alert > .fui-close, .fui-snackbar .fui-close, .fui-drawer-head .fui-close, .fui-dialog-closable > .fui-close { width: 44px; height: 44px; }
  .fui-alert > .fui-close { margin: -10px -12px -10px 0; }
  .fui-dialog-closable > .fui-close { top: 16px; right: 12px; }
  .fui-chip-with-button { min-height: 38px; border-radius: 19px; }
  .fui-chip-remove { width: 32px; height: 32px; }
}

/* For who asks their system for more contrast */
@media (prefers-contrast: more) {
  :where(:root) {
    --fui-text-2: var(--fui-text);
    --fui-border: light-dark(#686872, #8a8a96);
    --fui-edge: light-dark(#4b4b55, #b0b0ba);
    --fui-primary: light-dark(#4338ca, #a5b4fc);
    --fui-primary-strong: light-dark(#312e81, #c7d2fe);
    --fui-success: light-dark(#065f46, #6ee7b7);
    --fui-warning: light-dark(#92400e, #fcd34d);
    --fui-rating: light-dark(#92400e, #fcd34d);
    --fui-error: light-dark(#991b1b, #fca5a5);
    --fui-error-strong: light-dark(#7f1d1d, #fecaca);
  }
}
`;

/**
 * The library's styles, in a `<style>`. Call it once, before the first
 * component: in `head()`, or at the top of the page.
 *
 * The colors are light or dark as the app's `color-scheme` says. Set
 * `color-scheme: light dark` on `:root` to follow the system. To change a
 * color, set its property (`--fui-primary`, `--fui-radius`) on `:root` in your
 * own CSS, before or after this.
 *
 * @returns the `<style>` element
 *
 * @example
 * ```ts
 * head(() => {
 *   title("My app");
 *   Styles();
 * });
 * ```
 */
export function Styles(): HTMLStyleElement {
  return style(CSS);
}
