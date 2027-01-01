import { $, Mut, a, button, div, header, isSignal, li, nav, span, ul, type MaybeSignal } from "@fia/core";
import { Drawer } from "./drawer";
import { Icon } from "./icon";

/** One of the pages in an {@link AppBar}. */
export interface AppBarLink {
  /** What the page is called. */
  readonly label: string;
  /** Its address. */
  readonly href: string;
  /** Whether it is the page people are on, or has it. */
  readonly current?: MaybeSignal<boolean>;
}

/** What {@link AppBar} takes. */
export interface AppBarProps {
  /** What the site or app is called. */
  readonly title: string;
  /** Where the title leads, usually the front page. */
  readonly href?: string;
  /** Draws a logo before the title. It is decoration: give it `ariaHidden: true`, or `alt: ""`. */
  readonly logo?: () => void;
  /** The main pages. Where there is no room for them, they are in a menu from the side. */
  readonly links?: readonly AppBarLink[];
  /** Draws buttons at the end, such as the one for the account. */
  readonly actions?: () => void;
  /** Whether it stays at the top while the page scrolls. */
  readonly sticky?: boolean;
  /** What the links are, for screen readers. Default `"Main"`. */
  readonly linksLabel?: string;
  /** What the button for the links is called, and the title above them. Default `"Menu"`. */
  readonly menuLabel?: string;
}

/**
 * The bar at the top of every page: the name of the site, its main pages, and
 * a few buttons. Put it first in `body()`, outside of `main()`.
 *
 * @param props - the name of the site, its pages, and what is at the end
 * @returns the `<header>` element
 *
 * @example
 * ```ts
 * AppBar({ title: "Lamps & co", href: "/", links: [
 *   { label: "Shop", href: "/shop", current: true },
 *   { label: "Repairs", href: "/repairs" },
 * ] });
 * ```
 */
export function AppBar(props: AppBarProps): HTMLElement {
  const { title, href, logo, links = [], actions, sticky = false, linksLabel = "Main", menuLabel = "Menu" } = props;
  const open = $(Mut(false));
  const brand = (): void => {
    logo?.();
    span(title);
  };
  /** Shown once only: in the bar, or in the menu */
  const pages = (look: string, then: () => void): void => {
    nav({ class: look, ariaLabel: linksLabel }, () => {
      ul({ role: "list" }, () => {
        for (const { label, href: to, current = false } of links) {
          li(() => {
            a({ class: "fui-bar-link", href: to, textContent: label, ariaCurrent: $(() => ((isSignal(current) ? current.value : current) ? "page" : undefined)), onclick: then });
          });
        }
      });
    });
  };
  return header({ class: sticky ? "fui-bar fui-bar-sticky" : "fui-bar" }, () => {
    div({ class: "fui-bar-row" }, () => {
      if (links.length > 0) {
        button({ type: "button", class: "fui-bar-menu", ariaLabel: menuLabel, ariaHasPopup: "dialog", ariaExpanded: open, onclick: () => (open.value = true) }, () => {
          Icon("M4 7h16M4 12h16M4 17h16");
        });
      }
      if (href === undefined) span({ class: "fui-bar-title" }, brand);
      else a({ class: "fui-bar-title", href }, brand);
      if (links.length > 0) pages("fui-bar-links", () => {});
      if (actions) div({ class: "fui-bar-actions" }, actions);
    });
    if (links.length > 0) {
      Drawer({ title: menuLabel, open }, () => pages("fui-bar-pages", () => (open.value = false)));
    }
  });
}
