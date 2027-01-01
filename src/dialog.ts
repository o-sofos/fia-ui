import { div, h2, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Modal } from "./modal";

/** What {@link Dialog} takes. */
export interface DialogProps {
  /** What it is about or asks. It is the dialog's name for screen readers. */
  readonly title: string;
  /** Whether it is open. Closing it with Escape or a click outside turns it false. */
  readonly open: WritableSignal<boolean>;
  /** Draws the buttons at the bottom. Put the one that changes nothing first: it gets the focus. */
  readonly actions?: () => void;
}

/**
 * A window over the page that has to be answered or closed first. The focus
 * goes into it, stays in it, and returns to what opened it.
 *
 * @param props - its title, the signal that opens it, and its buttons
 * @param children - draws its content
 * @returns the `<dialog>` element
 *
 * @example
 * ```ts
 * const open = $(Mut(false));
 * Button({ label: "Delete…", onclick: () => (open.value = true) });
 * Dialog({ title: "Delete the file?", open, actions: () => {
 *   Button({ label: "Keep it", variant: "text", onclick: () => (open.value = false) });
 *   Button({ label: "Delete", color: "error", onclick: () => remove() });
 * } }, () => p("You can't undo this."));
 * ```
 */
export function Dialog(props: DialogProps, children: () => void): HTMLDialogElement {
  const { title, open, actions } = props;
  const id = newId("dialog");
  return Modal("fui-dialog", id, open, () => {
    div({ class: "fui-dialog-box" }, () => {
      h2({ id, class: "fui-dialog-title", textContent: title });
      div({ class: "fui-dialog-body" }, children);
      if (actions) div({ class: "fui-dialog-actions" }, actions);
    });
  });
}
