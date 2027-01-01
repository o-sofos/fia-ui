import { $, a, button, div, isSignal, li, span, ul, type MaybeSignal } from "@fia/core";

/** What {@link List} takes. */
export interface ListProps {
  /** What is in it, for screen readers. Not needed right below a heading that says it. */
  readonly label?: string;
  /** Whether there is a line between the items. */
  readonly dividers?: boolean;
}

/** What every {@link ListItem} takes. */
export interface ListItemBase {
  /** What it is. */
  readonly label: MaybeSignal<string>;
  /** A second line about it. */
  readonly text?: MaybeSignal<string>;
  /** Draws an icon or an `Avatar` before the label. It is decoration: the label says it. */
  readonly start?: () => void;
  /** Draws what belongs to it at the end, such as a button or a number. It isn't part of the link or button. */
  readonly end?: () => void;
}

/** A {@link ListItem} that is only to read. */
export interface ListItemText extends ListItemBase {
  readonly href?: never;
  readonly current?: never;
  readonly onclick?: never;
  readonly disabled?: never;
}

/** A {@link ListItem} that leads to a page. */
export interface ListItemLink extends ListItemBase {
  /** The page's address. */
  readonly href: string;
  /** Whether it is the page people are on. */
  readonly current?: MaybeSignal<boolean>;
  readonly onclick?: never;
  readonly disabled?: never;
}

/** A {@link ListItem} that does something. */
export interface ListItemAction extends ListItemBase {
  /** What a press does. */
  readonly onclick: () => void;
  /** Whether it can't be pressed. */
  readonly disabled?: MaybeSignal<boolean>;
  readonly href?: never;
  readonly current?: never;
}

/** What {@link ListItem} takes: a page it leads to, something it does, or neither. */
export type ListItemProps = ListItemText | ListItemLink | ListItemAction;

/**
 * Things below each other: files, people, the pages of a site. Put a
 * {@link ListItem} in it for each; with `Each`, the list follows a signal.
 *
 * @param props - its name for screen readers, and how it looks
 * @param children - draws the items
 * @returns the `<ul>` element
 *
 * @example
 * ```ts
 * List({ label: "Files" }, () => {
 *   Each(() => files.all, (file) => ListItem({ label: file.name, text: file.size }));
 * });
 * ```
 */
export function List(props: ListProps, children: () => void): HTMLUListElement {
  const { label, dividers = false } = props;
  return ul({ class: dividers ? "fui-list fui-list-lines" : "fui-list", ...(label === undefined ? {} : { ariaLabel: label }) }, children);
}

/**
 * One thing in a {@link List}. With `href` all of it is a link, with `onclick` a button.
 *
 * @param props - what it says, and where it leads or what it does
 * @returns the `<li>` element
 *
 * @example
 * ```ts
 * ListItem({ label: "Inbox", href: "/inbox", current: true });
 * ListItem({ label: "Ada Lovelace", text: "Mathematician", start: () => Avatar({ name: "Ada Lovelace", decorative: true }) });
 * ```
 */
export function ListItem(props: ListItemProps): HTMLLIElement {
  const { label, text, start, end } = props;
  const content = (): void => {
    if (start) span({ class: "fui-item-start", ariaHidden: true }, start);
    span({ class: "fui-item-words" }, () => {
      span({ class: "fui-item-label", textContent: label });
      if (text !== undefined) span({ class: "fui-item-text", textContent: text });
    });
  };
  return li({ class: "fui-item" }, () => {
    if (props.href !== undefined) {
      const { current = false } = props;
      a({ class: "fui-item-body fui-item-press", href: props.href, ariaCurrent: $(() => ((isSignal(current) ? current.value : current) ? "page" : undefined)) }, content);
    } else if (props.onclick !== undefined) {
      const { onclick, disabled = false } = props;
      button({ type: "button", class: "fui-item-body fui-item-press", disabled, onclick: () => onclick() }, content);
    } else {
      div({ class: "fui-item-body" }, content);
    }
    if (end) div({ class: "fui-item-end" }, end);
  });
}
