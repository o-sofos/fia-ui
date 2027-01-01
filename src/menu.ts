import { $, Mut, a, button, div, isSignal, span, type MaybeSignal } from "@fia/core";
import { closeOutside, float } from "./floating";
import { newId } from "./ids";
import type { Color, Size } from "./types";

/** Something a {@link Menu} does. */
export interface MenuAction {
  /** What it does, in a few words. */
  readonly label: MaybeSignal<string>;
  /** Does it. The menu has closed by then, and the focus is on its button. */
  readonly onclick: () => void;
  /** Draws an icon before the label. The icon is decoration: give it `ariaHidden: true`. */
  readonly icon?: () => void;
  /** `"error"` for something that can't be undone. */
  readonly color?: "error";
  /** Whether it can't be done now. It stays in the menu, so people know that it exists. */
  readonly disabled?: MaybeSignal<boolean>;
  readonly href?: never;
}

/** A page a {@link Menu} leads to. */
export interface MenuLink {
  /** What the page is called. */
  readonly label: MaybeSignal<string>;
  /** Its address. */
  readonly href: string;
  /** Draws an icon before the label. The icon is decoration: give it `ariaHidden: true`. */
  readonly icon?: () => void;
  readonly onclick?: never;
}

/** One line of a {@link Menu}: something it does, or a page it leads to. */
export type MenuItem = MenuAction | MenuLink;

/** What {@link Menu} takes. */
export interface MenuProps {
  /** What the button says, or its name for screen readers when it has an `icon`. */
  readonly label: string;
  /** What is in the menu, in order. */
  readonly items: readonly MenuItem[];
  /** Draws an icon in place of the label. Give it `ariaHidden: true`: the label is the name. */
  readonly icon?: () => void;
  /** How much the button stands out. Default `"outlined"`, and `"text"` with an icon. */
  readonly variant?: "contained" | "outlined" | "text";
  /** The button's color. Default `"neutral"`. */
  readonly color?: Color;
  /** The button's size. Default `"medium"`. */
  readonly size?: Size;
}

/**
 * A button that opens a list of things to do. The arrow keys, Home, End and the
 * first letter of a line move in it; Escape closes it and returns to the button.
 *
 * To choose a value, use a `Select`; for the pages of a site, a `nav` with links.
 *
 * @param props - what the button says, and what is in the menu
 * @returns the element around the button and the menu
 *
 * @example
 * ```ts
 * Menu({ label: "File", items: [
 *   { label: "Rename…", onclick: () => rename() },
 *   { label: "Delete", color: "error", onclick: () => remove() },
 * ] });
 * ```
 */
export function Menu(props: MenuProps): HTMLDivElement {
  const { label, items, icon, variant = icon ? "text" : "outlined", color = "neutral", size = "medium" } = props;
  const id = newId("menu");
  const open = $(Mut(false));
  const lines: HTMLElement[] = [];
  /** Which line gets the focus when it opens */
  let first = 0;

  const show = (line: number): void => {
    first = line;
    open.value = true;
  };
  const close = (): void => {
    open.value = false;
  };

  return div({
    class: "fui-menu-host",
    onfocusout: (e) => {
      // Gone to something else on the page. Without a target it is another window, or a press, which closeOutside() hears.
      if (e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) close();
    },
  }, (host) => {
    const opener = button({
      type: "button",
      id: `${id}-button`,
      class: ["fui-button", `fui-button-${variant}`, `fui-button-${size}`, `fui-${color}`, icon ? "fui-button-icon" : "fui-menu-button"],
      ariaHasPopup: "menu",
      ariaExpanded: open,
      ariaControls: id,
      onclick: () => {
        if (open.peek()) close();
        else show(0);
      },
      onkeydown: (e) => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        show(e.key === "ArrowDown" ? 0 : items.length - 1);
      },
    }, () => {
      icon?.();
      span({ class: icon ? "fui-hidden" : "", textContent: label });
    });

    const box = div({
      id,
      role: "menu",
      class: "fui-floating fui-menu",
      popover: "manual",
      ariaLabelledBy: `${id}-button`,
      hidden: $(() => !open.value),
      onkeydown: (e) => {
        const at = lines.findIndex((line) => line === document.activeElement);
        const end = lines.length - 1;
        let to: number;
        if (e.key === "ArrowDown") to = at === end ? 0 : at + 1;
        else if (e.key === "ArrowUp") to = at <= 0 ? end : at - 1;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = end;
        else if (e.key === "Escape") {
          // Only the menu: not also the dialog it may be in
          e.preventDefault();
          opener.focus();
          close();
          return;
        } else if (e.key === "Tab") {
          // On from the button, as if the menu had never been there
          opener.focus();
          close();
          return;
        } else if (e.key === " " && lines[at] instanceof HTMLAnchorElement) {
          e.preventDefault();
          lines[at].click();
          return;
        } else if (e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const starts = (line: HTMLElement): boolean => (line.textContent ?? "").trim().toLowerCase().startsWith(e.key.toLowerCase());
          const after = lines.findIndex((line, i) => i > at && starts(line));
          to = after === -1 ? lines.findIndex(starts) : after;
        } else return;
        e.preventDefault();
        lines[to]?.focus();
      },
    }, () => {
      for (const item of items) {
        const content = (): void => {
          item.icon?.();
          span(item.label);
        };
        if (item.href !== undefined) {
          lines.push(a({ role: "menuitem", class: "fui-menu-item", href: item.href, tabIndex: -1, onclick: close }, content));
          continue;
        }
        const { onclick, disabled = false, color: itemColor } = item;
        const off = (): boolean => (isSignal(disabled) ? disabled.value : disabled);
        lines.push(
          button({
            type: "button",
            role: "menuitem",
            class: ["fui-menu-item", itemColor === "error" ? "fui-menu-item-error" : ""],
            tabIndex: -1,
            ariaDisabled: $(() => (off() ? "true" : undefined)),
            onclick: () => {
              if (isSignal(disabled) ? disabled.peek() : disabled) return;
              // First, so that a dialog it opens gives the focus back to the button
              opener.focus();
              close();
              onclick();
            },
          }, content),
        );
      }
    });

    float({ anchor: opener, box, open, onopen: () => lines[first]?.focus() });
    closeOutside(host, open, close);
  });
}
