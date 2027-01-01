import { details, div, h2, h3, h4, span, summary, type WritableSignal } from "@fia/core";

/** What {@link Accordion} takes. */
export interface AccordionProps {
  /** The line that is always there. A press on it shows or hides the rest. */
  readonly title: string;
  /** Whether the rest shows: a signal to follow and change it, or how it starts. Default false. */
  readonly open?: WritableSignal<boolean> | boolean;
  /** Makes the title a heading, so that screen readers find it among the headings: one below the heading the accordions are under. */
  readonly level?: 2 | 3 | 4;
  /** Accordions with the same group open one at a time. */
  readonly group?: string;
}

/**
 * A title that opens to show more. Browsers find text in a closed one with
 * their own search, and open it.
 *
 * @param props - its title and whether it is open
 * @param children - draws what it shows when it is open
 * @returns the `<details>` element
 *
 * @example
 * ```ts
 * Accordion({ title: "Can I change my plan later?" }, () => p("Yes, at any time."));
 * ```
 */
export function Accordion(props: AccordionProps, children: () => void): HTMLDetailsElement {
  const { title, open = false, group, level } = props;
  return details(
    {
      class: "fui-accordion",
      ...(group === undefined ? {} : { name: group }),
      open,
      ontoggle: (e) => {
        if (typeof open !== "boolean") open.value = e.currentTarget.open;
      },
    },
    () => {
      summary({ class: "fui-accordion-title" }, () => {
        if (level === 2) h2({ class: "fui-accordion-heading", textContent: title });
        else if (level === 3) h3({ class: "fui-accordion-heading", textContent: title });
        else if (level === 4) h4({ class: "fui-accordion-heading", textContent: title });
        else span(title);
      });
      div({ class: "fui-accordion-body" }, children);
    },
  );
}
