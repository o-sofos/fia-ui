import { button, div, h2, type WritableSignal } from "@fia/core";
import { CLOSE, Icon } from "./icon";
import { newId } from "./ids";
import { Modal } from "./modal";

/** What {@link Drawer} takes. */
export interface DrawerProps {
  /** What is in it. It is the drawer's name for screen readers. */
  readonly title: string;
  /** Whether it is open. Its close button, Escape and a click outside turn it false. */
  readonly open: WritableSignal<boolean>;
  /** The edge of the window it comes from. Default `"left"`. */
  readonly side?: "left" | "right" | "top" | "bottom";
  /** What its close button is called. Default `"Close"`. */
  readonly closeLabel?: string;
}

/**
 * A panel that comes in from an edge of the window, over the page: the menu of
 * a site on a phone, filters, a cart. The focus goes into it, stays in it, and
 * returns to what opened it.
 *
 * @param props - its title, the signal that opens it, and where it comes from
 * @param children - draws its content
 * @returns the `<dialog>` element
 *
 * @example
 * ```ts
 * const open = $(Mut(false));
 * Button({ label: "Filters", onclick: () => (open.value = true) });
 * Drawer({ title: "Filters", side: "right", open }, () => Checkbox({ label: "In stock", checked: inStock }));
 * ```
 */
export function Drawer(props: DrawerProps, children: () => void): HTMLDialogElement {
  const { title, open, side = "left", closeLabel = "Close" } = props;
  const id = newId("drawer");
  return Modal(`fui-drawer fui-drawer-${side}`, id, open, () => {
    div({ class: "fui-drawer-box" }, () => {
      div({ class: "fui-drawer-head" }, () => {
        h2({ id, class: "fui-drawer-title", textContent: title });
        button({ type: "button", class: "fui-close", ariaLabel: closeLabel, onclick: () => (open.value = false) }, () => {
          Icon(CLOSE);
        });
      });
      div({ class: "fui-drawer-body" }, children);
    });
  });
}
