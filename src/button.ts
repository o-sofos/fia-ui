import { $, Show, button, span, type MaybeSignal, type Signal } from "@fia/core";
import type { Color, Size } from "./types";

/** What {@link Button} takes. */
export interface ButtonProps {
  /** What the button says. It is also its name for screen readers. */
  readonly label: MaybeSignal<string>;
  /** What a press does. Not needed for a `submit` button in a form. */
  readonly onclick?: (event: MouseEvent) => void;
  /** How much it stands out: filled, with an outline, or text alone. Default `"contained"`. */
  readonly variant?: "contained" | "outlined" | "text";
  /** Its color. Default `"primary"`. */
  readonly color?: Color;
  /** Its size. Default `"medium"`. */
  readonly size?: Size;
  /** What it does in a form. Default `"button"`: nothing. */
  readonly type?: "button" | "submit" | "reset";
  /** Whether it can't be pressed. */
  readonly disabled?: MaybeSignal<boolean>;
  /** While true it shows a spinner and ignores presses, and keeps the focus. */
  readonly loading?: Signal<boolean>;
  /** What screen readers say when `loading` turns true. Default `"Loading"`. */
  readonly loadingLabel?: string;
  /** Draws an icon before the label. The icon is decoration: give it `ariaHidden: true`. */
  readonly startIcon?: () => void;
  /** Draws an icon after the label. */
  readonly endIcon?: () => void;
  /** As wide as what it is in. */
  readonly fullWidth?: boolean;
}

/**
 * A button: something to press that does something. To go somewhere, use a link.
 *
 * @param props - its label, what a press does, and how it looks
 * @returns the `<button>` element
 *
 * @example
 * ```ts
 * Button({ label: "Save", onclick: () => save() });
 * Button({ label: "Delete", variant: "outlined", color: "error", onclick: () => remove() });
 * ```
 */
export function Button(props: ButtonProps): HTMLButtonElement {
  const { label, onclick, variant = "contained", color = "primary", size = "medium", type = "button", disabled = false, loading, loadingLabel = "Loading", startIcon, endIcon, fullWidth = false } = props;
  const busy = $(() => (loading?.value ? "true" : undefined));
  const pressed = button(
    {
      type,
      class: ["fui-button", `fui-button-${variant}`, `fui-button-${size}`, `fui-${color}`, fullWidth ? "fui-button-wide" : ""],
      disabled,
      // Not `disabled`, which would drop the focus of someone who just pressed it. Not `ariaBusy` either: some screen readers skip what is busy.
      ariaDisabled: busy,
      onclick: (e) => {
        if (loading && loading.peek()) {
          e.preventDefault();
          return;
        }
        onclick?.(e);
      },
    },
    () => {
      if (loading) Show(loading, () => span({ class: "fui-spinner", ariaHidden: true }));
      startIcon?.();
      span(label);
      endIcon?.();
    },
  );
  // Next to the button: inside, it would be part of its name. Always on the page: screen readers say only what changes inside it.
  if (loading) span({ class: "fui-hidden", role: "status", textContent: $(() => (loading.value ? loadingLabel : "")) });
  return pressed;
}
