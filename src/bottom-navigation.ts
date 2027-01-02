import { $, a, isSignal, li, nav, span, ul, type MaybeSignal } from "@fia/core";

/** One of the pages in a {@link BottomNavigation}. */
export interface BottomNavigationLink {
  /** What the page is called, in a word. It is always there: an icon alone says too little. */
  readonly label: string;
  /** Its address. */
  readonly href: string;
  /** Draws its icon, 24 by 24 pixels. The icon is decoration: give it `ariaHidden: true`. */
  readonly icon: () => void;
  /** Whether it is the page people are on, or has it. */
  readonly current?: MaybeSignal<boolean>;
}

/** What {@link BottomNavigation} takes. */
export interface BottomNavigationProps {
  /** The main pages: three to five. */
  readonly links: readonly BottomNavigationLink[];
  /** Whether it stays at the bottom of the window while the page scrolls. */
  readonly sticky?: boolean;
  /** What the links are, for screen readers. Give it another name than that of other links on the page. Default `"Main"`. */
  readonly label?: string;
}

/**
 * The main pages of an app for phones, where a thumb gets to them. Put it last
 * in `body()`, outside of `main()`. On a wide window, use an `AppBar`.
 *
 * @param props - the pages, and whether it stays in view
 * @returns the `<nav>` element
 *
 * @example
 * ```ts
 * BottomNavigation({ sticky: true, links: [
 *   { label: "Home", href: "/", icon: HomeIcon, current: true },
 *   { label: "Search", href: "/search", icon: SearchIcon },
 *   { label: "Saved", href: "/saved", icon: HeartIcon },
 * ] });
 * ```
 */
export function BottomNavigation(props: BottomNavigationProps): HTMLElement {
  const { links, sticky = false, label = "Main" } = props;
  return nav({ class: sticky ? "fui-bottom fui-bottom-sticky" : "fui-bottom", ariaLabel: label }, () => {
    ul({ role: "list", class: "fui-bottom-links" }, () => {
      for (const { label: name, href, icon, current = false } of links) {
        li(() => {
          a({ class: "fui-bottom-link", href, ariaCurrent: $(() => ((isSignal(current) ? current.value : current) ? "page" : undefined)) }, () => {
            span({ class: "fui-bottom-icon", ariaHidden: true }, icon);
            span({ class: "fui-bottom-label", textContent: name });
          });
        });
      }
    });
  });
}
