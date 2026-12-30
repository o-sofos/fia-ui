import { details, div, span, summary, type WritableSignal } from "@fia/core";

/** What {@link Accordion} takes. */
export interface AccordionProps {
  /** The line that is always there. A press on it shows or hides the rest. */
  readonly title: string;
  /** Whether the rest shows: a signal to follow and change it, or how it starts. Default false. */
  readonly open?: WritableSignal<boolean> | boolean;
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
  const { title, open = false, group } = props;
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
        span(title);
      });
      div({ class: "fui-accordion-body" }, children);
    },
  );
}
