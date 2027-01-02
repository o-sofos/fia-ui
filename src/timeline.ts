import { div, li, ol, span, time } from "@fia/core";
import type { Color } from "./types";

/** What {@link Timeline} takes. */
export interface TimelineProps {
  /** What happened, for screen readers. Not needed right below a heading that says it. */
  readonly label?: string;
}

/** What {@link TimelineItem} takes. */
export interface TimelineItemProps {
  /** What happened. */
  readonly label: string;
  /** When, as people read it: "Monday, 09:30". */
  readonly time?: string;
  /** The same for machines: `"2027-03-31T09:30"`. */
  readonly dateTime?: string;
  /** More about it. */
  readonly text?: string;
  /** Draws an icon in the dot. It is decoration: the label says it. */
  readonly icon?: () => void;
  /** The dot's color. Say the same in words: a color doesn't reach everyone. Default `"neutral"`. */
  readonly color?: Color;
}

/**
 * What happened, one after the other: an order on its way, the changes to a
 * document. Put a {@link TimelineItem} in it for each. For steps someone still
 * has to take, use a `Stepper`.
 *
 * @param props - its name for screen readers
 * @param children - draws the items, in order
 * @returns the `<ol>` element
 *
 * @example
 * ```ts
 * Timeline({ label: "Your parcel" }, () => {
 *   TimelineItem({ label: "Delivered", time: "Today, 11:05", color: "success" });
 *   TimelineItem({ label: "Sent", time: "Yesterday, 16:40" });
 * });
 * ```
 */
export function Timeline(props: TimelineProps, children: () => void): HTMLOListElement {
  const { label } = props;
  return ol({ class: "fui-timeline", ...(label === undefined ? {} : { ariaLabel: label }) }, children);
}

/**
 * One thing that happened, in a {@link Timeline}.
 *
 * @param props - what happened, and when
 * @param children - draws more below it, such as a picture or a `Button`
 * @returns the `<li>` element
 *
 * @example
 * ```ts
 * TimelineItem({ label: "Ada changed the title", time: "31 March, 09:30", dateTime: "2027-03-31T09:30" });
 * ```
 */
export function TimelineItem(props: TimelineItemProps, children?: () => void): HTMLLIElement {
  const { label, time: when, dateTime, text, icon, color = "neutral" } = props;
  return li({ class: ["fui-event", `fui-${color}`] }, () => {
    span({ class: icon ? "fui-event-dot fui-event-icon" : "fui-event-dot", ariaHidden: true }, () => icon?.());
    div({ class: "fui-event-body" }, () => {
      span({ class: "fui-event-label", textContent: label });
      if (when !== undefined) time({ class: "fui-event-text", textContent: when, ...(dateTime === undefined ? {} : { dateTime }) });
      if (text !== undefined) span({ class: "fui-event-text", textContent: text });
      if (children) div({ class: "fui-event-more" }, children);
    });
  });
}
