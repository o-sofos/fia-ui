import { $, Mut, div, onCleanup, span } from "@fia/core";

/** What {@link Skeleton} takes. */
export interface SkeletonProps {
  /** What is on its way, for screen readers: "Loading your trips". */
  readonly label: string;
  /** What the content will look like: lines of text, the rows of a `List`, a `Card`, or a picture. Default `"text"`. */
  readonly shape?: "text" | "list" | "card" | "picture";
  /** How many lines or rows. Default 3. A picture has none. */
  readonly count?: number;
}

/** What is here sooner than this needs no words: they would only be in the way of the content */
const SAID_AFTER = 500;

/**
 * The outline of content that is still loading, so the page doesn't jump when
 * it comes. Show it in its place, and take it away after. When people wait for
 * something they did, use a `Button`'s `loading` or a `Progress`.
 *
 * @param props - what is loading, and what it will look like
 * @returns the element around the outline
 *
 * @example
 * ```ts
 * Match(trips, "status", {
 *   loading: () => Skeleton({ label: "Loading your trips", shape: "list" }),
 *   ready: ({ value }) => Trips(value),
 *   error: () => Alert({ severity: "error", text: "Your trips didn't load." }),
 * });
 * ```
 */
export function Skeleton(props: SkeletonProps): HTMLDivElement {
  const { label, shape = "text", count = 3 } = props;
  // Words that come in together with their element aren't said
  const said = $(Mut(""));
  const timer = setTimeout(() => (said.value = label), SAID_AFTER);
  onCleanup(() => clearTimeout(timer));

  const lines = (): void => {
    for (let i = 0; i < count; i++) div({ class: "fui-bone fui-bone-line" });
  };
  return div({ class: "fui-skeleton" }, () => {
    span({ class: "fui-hidden", role: "status", textContent: said });
    div({ class: `fui-bones fui-bones-${shape}`, ariaHidden: true }, () => {
      if (shape === "text") lines();
      else if (shape === "list") {
        for (let i = 0; i < count; i++) {
          div({ class: "fui-bones-row" }, () => {
            div({ class: "fui-bone fui-bone-round" });
            div({ class: "fui-bones-words" }, () => {
              div({ class: "fui-bone fui-bone-line" });
              div({ class: "fui-bone fui-bone-line" });
            });
          });
        }
      } else if (shape === "card") {
        div({ class: "fui-bone fui-bone-picture" });
        div({ class: "fui-bones-words" }, () => {
          div({ class: "fui-bone fui-bone-title" });
          lines();
        });
      } else div({ class: "fui-bone fui-bone-picture" });
    });
  });
}
