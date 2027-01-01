import { $, Show, isSignal, span, type MaybeSignal } from "@fia/core";
import type { Color } from "./types";

/** What {@link Badge} takes. */
export interface BadgeProps {
  /** How many. At 0 the badge is gone. */
  readonly count: MaybeSignal<number>;
  /** What is counted, for screen readers: ``(n) => `${n} unread messages` ``. */
  readonly label: (count: number) => string;
  /** The highest number it shows: after it comes a plus. Default 99. */
  readonly max?: number;
  /** A dot in place of the number. Screen readers still say the label. */
  readonly dot?: boolean;
  /** Its color. Default `"error"`. */
  readonly color?: Color;
}

/**
 * A small number on the corner of something, such as a button: how many there
 * are to look at.
 *
 * @param props - how many, and what they are
 * @param children - draws what it is on
 * @returns the element around both
 *
 * @example
 * ```ts
 * Badge({ count: unread, label: (n) => `${n} unread messages` }, () => Button({ label: "Inbox", onclick: () => openInbox() }));
 * ```
 */
export function Badge(props: BadgeProps, children: () => void): HTMLSpanElement {
  const { count, label, max = 99, dot = false, color = "error" } = props;
  const many = $(() => (isSignal(count) ? count.value : count));
  return span({ class: "fui-badge-host" }, () => {
    children();
    Show(() => many.value > 0, () => {
      span({ class: ["fui-badge", `fui-${color}`, dot ? "fui-badge-dot" : ""], ariaHidden: true, textContent: dot ? "" : $(() => (many.value > max ? `${max}+` : String(many.value))) });
      span({ class: "fui-hidden", textContent: $(() => label(many.value)) });
    });
  });
}
