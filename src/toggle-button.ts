import { $, button, div, fieldset, input, label, legend, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import type { Option, Size } from "./types";

/** What {@link ToggleButton} takes. */
export interface ToggleButtonProps {
  /** What it turns on. Keep it the same when it is on: "Bold", not "Turn bold off". With an `icon` it is the name for screen readers only. */
  readonly label: string;
  /** Whether it is on. */
  readonly pressed: WritableSignal<boolean>;
  /** Draws an icon in place of the label. Give it `ariaHidden: true`: the label is the name. */
  readonly icon?: () => void;
  /** Its size. Default `"medium"`. */
  readonly size?: Size;
  /** Whether it can't be pressed. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * A button that stays down until it is pressed again: bold text, a filter, a
 * grid over a map. For a setting, use a `Switch`; for one of several, a
 * `ToggleGroup`.
 *
 * @param props - what it turns on, and the signal that says whether it is on
 * @returns the `<button>` element
 *
 * @example
 * ```ts
 * const bold = $(Mut(false));
 * ToggleButton({ label: "Bold", pressed: bold });
 * ```
 */
export function ToggleButton(props: ToggleButtonProps): HTMLButtonElement {
  const { label: text, pressed, icon, size = "medium", disabled = false } = props;
  return button({
    type: "button",
    class: ["fui-button", `fui-button-${size}`, "fui-toggle", icon ? "fui-button-icon" : ""],
    ariaPressed: pressed,
    disabled,
    onclick: () => (pressed.value = !pressed.value),
  }, () => {
    icon?.();
    span({ class: icon ? "fui-hidden" : "", textContent: text });
  });
}

/** One of the choices in a {@link ToggleGroup}. */
export interface ToggleOption<T extends string> extends Option<T> {
  /** Draws an icon in place of the label. Give it `ariaHidden: true`: the label is the name. */
  readonly icon?: () => void;
}

/** What {@link ToggleGroup} takes. */
export interface ToggleGroupProps<T extends string> {
  /** What to choose. Screen readers say it before the options. */
  readonly label: string;
  /** The value of the chosen option. */
  readonly value: WritableSignal<T>;
  /** What there is to choose from. */
  readonly options: readonly ToggleOption<T>[];
  /** Whether the label is for screen readers only, where the page shows what it is about. */
  readonly labelHidden?: boolean;
  /** Its size. Default `"medium"`. */
  readonly size?: Size;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether none of it can be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * One choice from a few short ones, as buttons side by side: a list or a map,
 * day, week or month. They work like radio buttons: Tab goes to the chosen one,
 * and the arrow keys choose another.
 *
 * @param props - its label, the signal that holds the choice, and the options
 * @returns the `<fieldset>` around the options
 *
 * @example
 * ```ts
 * const view = $(Mut<"list" | "map">("list"));
 * ToggleGroup({ label: "Show as", value: view, options: [{ value: "list", label: "List" }, { value: "map", label: "Map" }] });
 * ```
 */
export function ToggleGroup<T extends string>(props: ToggleGroupProps<T>): HTMLFieldSetElement;
export function ToggleGroup(props: ToggleGroupProps<string>): HTMLFieldSetElement {
  const { value, options, labelHidden = false, size = "medium", name = newId("toggle"), disabled = false } = props;
  return fieldset({ class: "fui-group", role: "radiogroup", disabled }, () => {
    legend({ class: labelHidden ? "fui-hidden" : "fui-label fui-toggle-label", textContent: props.label });
    div({ class: "fui-toggles" }, () => {
      for (const o of options) {
        label({ class: ["fui-button", `fui-button-${size}`, "fui-toggle", o.icon ? "fui-button-icon" : ""] }, () => {
          input({ type: "radio", class: "fui-toggle-radio", name, value: o.value, disabled: o.disabled ?? false, checked: $(() => value.value === o.value), onchange: () => (value.value = o.value) });
          o.icon?.();
          span({ class: o.icon ? "fui-hidden" : "", textContent: o.label });
        });
      }
    });
  });
}
