import { a, span, type MaybeSignal } from "@fia/core";
import { Icon } from "./icon";
import type { Color, Size } from "./types";

/** What {@link Link} takes. */
export interface LinkProps {
  /** What it leads to, in words that make sense on their own: "Prices for 2027", not "Click here". */
  readonly label: MaybeSignal<string>;
  /** The address. */
  readonly href: string;
  /** What it looks like: underlined words, or a button. Default `"inline"`. */
  readonly variant?: "inline" | "contained" | "outlined" | "text";
  /** Its color. Default `"primary"`. */
  readonly color?: Color;
  /** Its size, when it looks like a button. Default `"medium"`. */
  readonly size?: Size;
  /** Whether it opens in a new tab. Use it only where leaving the page would lose something, such as a half-filled form. */
  readonly newTab?: boolean;
  /** What screen readers say after the label then. Default `"opens in a new tab"`. */
  readonly newTabLabel?: string;
}

const OUT = "M8 7h9v9M17 7 7 17";

/**
 * Words that lead to another page, or to a place on this one. It can look like
 * a button, and still is a link: it can be copied, or opened in a new tab. For
 * something that happens here, use a `Button`.
 *
 * @param props - what it says, where it leads, and how it looks
 * @returns the `<a>` element
 *
 * @example
 * ```ts
 * Link({ label: "See all trips", href: "/trips" });
 * Link({ label: "Plan a trip", href: "/new", variant: "contained" });
 * ```
 */
export function Link(props: LinkProps): HTMLAnchorElement {
  const { label, href, variant = "inline", color = "primary", size = "medium", newTab = false, newTabLabel = "opens in a new tab" } = props;
  const look = variant === "inline" ? ["fui-link", `fui-${color}`] : ["fui-button", `fui-button-${variant}`, `fui-button-${size}`, `fui-${color}`];
  return a({ href, class: look, ...(newTab ? { target: "_blank" as const, rel: "noopener" } : {}) }, () => {
    span(label);
    if (newTab) {
      span({ class: "fui-hidden", textContent: ` (${newTabLabel})` });
      Icon(OUT);
    }
  });
}
