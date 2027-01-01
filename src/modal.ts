import { $e, dialog, type WritableSignal } from "@fia/core";

/**
 * A `<dialog>` over the page, open while the signal is true: for `Dialog` and
 * `Drawer`. The focus goes into it, stays in it, and returns to what opened
 * it. Escape and a press outside turn the signal false.
 */
export function Modal(look: string, titleId: string, open: WritableSignal<boolean>, children: () => void): HTMLDialogElement {
  return dialog(
    {
      class: ["fui-modal", look],
      ariaLabelledBy: titleId,
      onclose: () => (open.value = false),
      onclick: (e) => {
        // The dialog itself is only around its content: a click on it is one on the backdrop
        if (e.target === e.currentTarget) open.value = false;
      },
    },
    (el, onMount) => {
      children();
      // showModal() needs it on the page
      onMount(() => {
        $e(() => {
          if (open.value && !el.open) el.showModal();
          else if (!open.value && el.open) el.close();
        });
      });
    },
  );
}
