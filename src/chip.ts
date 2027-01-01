import { button, queryAll, span } from "@fia/core";
import { CLOSE, Icon } from "./icon";
import type { Color } from "./types";

/** What {@link Chip} takes. */
export interface ChipProps {
  /** What it says. */
  readonly label: string;
  /** Its color. Say the same in words: a color doesn't reach everyone. Default `"neutral"`. */
  readonly color?: Color;
  /** Draws an icon before the label. The icon is decoration: give it `ariaHidden: true`. */
  readonly icon?: () => void;
  /** Takes it away. With it, the chip has a button. */
  readonly onremove?: () => void;
  /** What that button is called. Default: "Remove" and the label. */
  readonly removeLabel?: string;
}

/** The list a chip is in, with or without an `li` around each */
const group = (chip: Element): Element | null => (chip.parentElement instanceof HTMLLIElement ? chip.parentElement.parentElement : chip.parentElement);

/**
 * A word or two about something: a tag, a status, a filter that is on. Put
 * several in a list. When one is removed, the focus goes to the next, and to the
 * list after the last one.
 *
 * @param props - what it says, its color, and what removes it
 * @returns the element around the label and the button
 *
 * @example
 * ```ts
 * Chip({ label: "Paid", color: "success" });
 * Chip({ label: "Vegan", onremove: () => remove("vegan") });
 * ```
 */
export function Chip(props: ChipProps): HTMLSpanElement {
  const { label, color = "neutral", icon, onremove, removeLabel = `Remove ${label}` } = props;
  return span({ class: ["fui-chip", `fui-${color}`, onremove ? "fui-chip-with-button" : ""] }, (chip) => {
    icon?.();
    span(label);
    if (!onremove) return;
    button({
      type: "button",
      class: "fui-chip-remove",
      ariaLabel: removeLabel,
      onclick: (e) => {
        const all = queryAll("button.fui-chip-remove");
        const others = all.ok ? all.value.filter((other) => group(other.parentElement ?? other) === group(chip)) : [];
        const at = others.indexOf(e.currentTarget);
        const around: HTMLElement[] = [];
        for (let el = chip.parentElement; el; el = el.parentElement) around.push(el);
        onremove();
        if (chip.isConnected) return;
        const next = others[at + 1] ?? others[at - 1] ?? around.find((el) => el.isConnected);
        if (!next) return;
        // The list, after its last chip: nothing else would say where people are
        if (!(next instanceof HTMLButtonElement) && !next.hasAttribute("tabindex")) next.tabIndex = -1;
        next.focus();
      },
    }, () => {
      Icon(CLOSE);
    });
  });
}
