import { $, button, isSignal, span, type MaybeSignal, type WritableSignal } from "@fia/core";

/** What {@link Switch} takes. */
export interface SwitchProps {
  /** What is on or off. Say the same in both states: "Notifications", not "Notifications are on". */
  readonly label: string;
  /** Whether it is on. */
  readonly checked: WritableSignal<boolean>;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * A setting that is on or off, and changes at once. In a form that is sent
 * later, use a `Checkbox`.
 *
 * @param props - its label and the signal that says whether it is on
 * @returns the `<button>` with the switch and its text
 *
 * @example
 * ```ts
 * const sound = $(Mut(true));
 * Switch({ label: "Sound", checked: sound });
 * ```
 */
export function Switch(props: SwitchProps): HTMLButtonElement {
  const { checked, disabled = false } = props;
  const off = $(() => (isSignal(disabled) ? disabled.value : disabled));
  const flip = (): void => {
    if (off.peek()) return;
    checked.value = !checked.value;
  };
  // Not `disabled`: a keyboard still reaches it, so people can find out that the setting is there
  return button({ type: "button", role: "switch", class: "fui-switch", ariaChecked: checked, ariaDisabled: $(() => (off.value ? "true" : undefined)), ...(disabled === true ? {} : { onclick: flip }) }, () => {
    span({ class: "fui-switch-track", ariaHidden: true });
    span(props.label);
  });
}
