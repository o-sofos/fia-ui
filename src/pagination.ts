import { $, Each, Mut, button, isSignal, li, nav, span, ul, type MaybeSignal, type WritableSignal } from "@fia/core";
import { Icon } from "./icon";

/** What {@link Pagination} takes. */
export interface PaginationProps {
  /** The page people are on, from 1. */
  readonly page: WritableSignal<number>;
  /** How many there are. */
  readonly pages: MaybeSignal<number>;
  /** What the pages are of, for screen readers: "Pages of results". Default `"Pages"`. */
  readonly label?: string;
  /** What the arrow back is called. Default `"Previous"`. */
  readonly previousLabel?: string;
  /** What the arrow on is called. Default `"Next"`. */
  readonly nextLabel?: string;
  /** What the button of a page is called, and what screen readers say when it is pressed. Default ``(n) => `Page ${n}` ``. */
  readonly pageLabel?: (page: number) => string;
}

/** Where pages are left out */
type Gap = "before" | "after";

/** The first, the last, and those around the current one: always as many, so that the buttons stay in place */
function shown(page: number, pages: number): readonly (number | Gap)[] {
  const range = (from: number, to: number): number[] => Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i);
  if (pages <= 7) return range(1, pages);
  if (page <= 4) return [...range(1, 5), "after", pages];
  if (page >= pages - 3) return [1, "before", ...range(pages - 4, pages)];
  return [1, "before", page - 1, page, page + 1, "after", pages];
}

/**
 * Buttons for the pages of something long, such as search results. It writes
 * the page to the signal; show that page's part yourself.
 *
 * @param props - the signal that holds the page, and how many there are
 * @returns the `<nav>` element
 *
 * @example
 * ```ts
 * const page = $(Mut(1));
 * Pagination({ page, pages: 12, label: "Pages of results" });
 * ```
 */
export function Pagination(props: PaginationProps): HTMLElement {
  const { page, pages, label = "Pages", previousLabel = "Previous", nextLabel = "Next", pageLabel = (n) => `Page ${n}` } = props;
  /** What a press did. The button that was pressed doesn't say it: "Next" stays "Next". */
  const went = $(Mut(""));
  const go = (to: number): void => {
    page.value = to;
    went.value = pageLabel(to);
  };
  const last = $(() => (isSignal(pages) ? pages.value : pages));

  /** Not `disabled` at the ends, which would drop the focus of someone who just pressed it */
  const step = (by: 1 | -1, text: string): void => {
    const off = $(() => (by === -1 ? page.value <= 1 : page.value >= last.value));
    li(() => {
      button({
        type: "button",
        class: "fui-page",
        ariaDisabled: $(() => (off.value ? "true" : undefined)),
        onclick: () => {
          if (off.peek()) return;
          go(page.peek() + by);
        },
      }, () => {
        Icon(by === -1 ? "m14.5 6-6 6 6 6" : "m9.5 6 6 6-6 6");
        span({ class: "fui-hidden", textContent: text });
      });
    });
  };

  return nav({ class: "fui-pagination", ariaLabel: label }, () => {
    ul(() => {
      step(-1, previousLabel);
      Each(() => shown(page.value, last.value), (item) => {
        if (typeof item !== "number") {
          // There is nothing to say about the pages left out: not an empty line in the list either
          li({ ariaHidden: true }, () => {
            span({ class: "fui-page-gap", textContent: "…" });
          });
          return;
        }
        li(() => {
          button({
            type: "button",
            class: "fui-page",
            ariaLabel: pageLabel(item),
            ariaCurrent: $(() => (page.value === item ? "page" : undefined)),
            textContent: String(item),
            onclick: () => go(item),
          });
        });
      });
      step(1, nextLabel);
    });
    span({ class: "fui-hidden", role: "status", textContent: went });
  });
}
