import { a, article, div, h2, h3, h4, p, span } from "@fia/core";

/** What {@link Card} takes. */
export interface CardProps {
  /** What the card is about. */
  readonly title: string;
  /** A line below the title. */
  readonly subtitle?: string;
  /** Which heading the title is: one below the heading the cards are under. Default 2. */
  readonly level?: 2 | 3 | 4;
  /** Where the title leads. The whole card can then be clicked. */
  readonly href?: string;
  /** Draws a picture across the top. */
  readonly media?: () => void;
  /** Draws buttons at the bottom. */
  readonly actions?: () => void;
}

/**
 * One thing among others: a product, a person, an article.
 *
 * @param props - its title, and what is above and below the content
 * @param children - draws its content
 * @returns the `<article>` element
 *
 * @example
 * ```ts
 * Card({ title: "Lisbon", subtitle: "3 nights", level: 3 }, () => p("Tiles, trams and custard tarts."));
 * ```
 */
export function Card(props: CardProps, children?: () => void): HTMLElement {
  const { title, subtitle, level = 2, href, media, actions } = props;
  const content = (): void => {
    if (href === undefined) span(title);
    else a(href, title, { class: "fui-card-link" });
  };
  return article({ class: "fui-card" }, () => {
    if (media) div({ class: "fui-card-media" }, media);
    div({ class: "fui-card-body" }, () => {
      if (level === 2) h2({ class: "fui-card-title" }, content);
      else if (level === 3) h3({ class: "fui-card-title" }, content);
      else h4({ class: "fui-card-title" }, content);
      if (subtitle !== undefined) p({ class: "fui-card-subtitle", textContent: subtitle });
      children?.();
    });
    if (actions) div({ class: "fui-card-actions" }, actions);
  });
}
