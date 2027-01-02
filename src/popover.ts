import { $, Mut, button, div, span } from "@fia/core";
import { closeOutside, float } from "./floating";
import { newId } from "./ids";
import type { Color, Size } from "./types";

/** What {@link Popover} takes. */
export interface PopoverProps {
  /** What the button says, or its name for screen readers when it has an `icon`. */
  readonly label: string;
  /** Draws an icon in place of the label. Give it `ariaHidden: true`: the label is the name. */
  readonly icon?: () => void;
  /** How much the button stands out. Default `"outlined"`, and `"text"` with an icon. */
  readonly variant?: "contained" | "outlined" | "text";
  /** The button's color. Default `"neutral"`. */
  readonly color?: Color;
  /** The button's size. Default `"medium"`. */
  readonly size?: Size;
  /** Where the box goes when there is room: otherwise it is on another side. Default `"bottom"`. */
  readonly side?: "top" | "bottom" | "left" | "right";
}

/**
 * A button that shows a box next to it: filters, an explanation, a few
 * settings. The rest of the page still works. Tab goes from the button into the
 * box, and leaving it, Escape or a press outside closes it.
 *
 * For a list of things to do, use a `Menu`; for a question that has to be
 * answered first, a `Dialog`.
 *
 * @param props - what the button says and how it looks
 * @param children - draws what is in the box. It gets a function that closes it and returns to the button.
 * @returns the element around the button and the box
 *
 * @example
 * ```ts
 * Popover({ label: "Filters" }, (close) => {
 *   Checkbox({ label: "Open now", checked: openNow });
 *   Button({ label: "Done", onclick: close });
 * });
 * ```
 */
export function Popover(props: PopoverProps, children: (close: () => void) => void): HTMLDivElement {
  const { label, icon, variant = icon ? "text" : "outlined", color = "neutral", size = "medium", side = "bottom" } = props;
  const id = newId("popover");
  const open = $(Mut(false));
  let opener: HTMLButtonElement | undefined;
  const close = (): void => {
    open.value = false;
  };
  const back = (): void => {
    // First the focus: what goes away would take it along
    opener?.focus();
    close();
  };
  return div({
    class: "fui-menu-host",
    onkeydown: (e) => {
      // Something in the box may have closed with it: its own menu, a list
      if (e.key !== "Escape" || e.defaultPrevented || !open.peek()) return;
      // Only the box: not also the dialog it may be in
      e.preventDefault();
      back();
    },
    onfocusout: (e) => {
      // Gone to something else on the page. Without a target it is another window, or a press, which closeOutside() hears.
      if (e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) close();
    },
  }, (host) => {
    opener = button({
      type: "button",
      class: ["fui-button", `fui-button-${variant}`, `fui-button-${size}`, `fui-${color}`, icon ? "fui-button-icon" : "fui-menu-button"],
      ariaExpanded: open,
      ariaControls: id,
      onclick: () => (open.value = !open.value),
    }, () => {
      icon?.();
      span({ class: icon ? "fui-hidden" : "", textContent: label });
    });
    // It takes the focus of a press on its text, so that Escape still gets here
    const box = div({ id, role: "group", class: "fui-floating fui-popover", popover: "manual", tabIndex: -1, ariaLabel: label, hidden: $(() => !open.value) }, () => {
      div({ class: "fui-popover-body" }, () => children(back));
    });
    float({ anchor: opener, box, open, side });
    closeOutside(host, open, close);
  });
}
