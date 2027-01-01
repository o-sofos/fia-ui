import { div, hr, span } from "@fia/core";

/** What {@link Divider} takes. */
export interface DividerProps {
  /** A word or two in the middle of the line, such as "or". */
  readonly label?: string;
  /** From top to bottom, between things next to each other. They have to be in a row (`display: flex`). */
  readonly vertical?: boolean;
}

/**
 * A line between two parts of a page. Between the items of a `List`, use its
 * `dividers`; where a heading starts the next part, no line is needed.
 *
 * @param props - a word in the middle, and which way it goes
 * @returns the `<hr>`, or the element around the word and its lines
 *
 * @example
 * ```ts
 * Divider();
 * Divider({ label: "or" });
 * ```
 */
export function Divider(props: DividerProps = {}): HTMLElement {
  const { label, vertical = false } = props;
  const look = vertical ? "fui-divider fui-divider-vertical" : "fui-divider";
  if (label === undefined) return hr({ class: look, ...(vertical ? { ariaOrientation: "vertical" as const } : {}) });
  // Not a separator: screen readers don't say what is in one
  return div({ class: `${look} fui-divider-words` }, () => {
    span(label);
  });
}
