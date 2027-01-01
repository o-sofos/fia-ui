import { a, li, nav, ol, span } from "@fia/core";

/** What {@link Breadcrumbs} takes. */
export interface BreadcrumbsProps {
  /** The pages above this one, from the top. */
  readonly pages: readonly {
    /** What the page is called. */
    readonly label: string;
    /** Its address. */
    readonly href: string;
  }[];
  /** What this page is called. */
  readonly current: string;
  /** What the links are, for screen readers. Default `"Breadcrumbs"`. */
  readonly label?: string;
}

/**
 * Where a page is in a site: links to the pages above it.
 *
 * @param props - the pages above it, and what it is called
 * @returns the `<nav>` element
 *
 * @example
 * ```ts
 * Breadcrumbs({ pages: [{ label: "Shop", href: "/" }, { label: "Lamps", href: "/lamps" }], current: "Oak lamp" });
 * ```
 */
export function Breadcrumbs(props: BreadcrumbsProps): HTMLElement {
  const { pages, current, label = "Breadcrumbs" } = props;
  return nav({ class: "fui-breadcrumbs", ariaLabel: label }, () => {
    ol(() => {
      for (const page of pages) {
        li(() => {
          a(page.href, page.label, { class: "fui-breadcrumb" });
        });
      }
      li(() => {
        span({ ariaCurrent: "page", textContent: current });
      });
    });
  });
}
