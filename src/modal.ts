import { $e, dialog, onCleanup, queryAll, type WritableSignal } from "@fia/core";

/**
 * A `<dialog>` over the page, open while the signal is true: for `Dialog` and
 * `Drawer`. The focus goes into it, stays in it, and returns to what opened
 * it. Escape and a press outside turn the signal false.
 *
 * @param children - draws what is in it, and returns the part that screen readers say when it opens, if it is only text
 */
export function Modal(look: string, titleId: string, open: WritableSignal<boolean>, children: () => HTMLElement | undefined): HTMLDialogElement {
  /** Where a press began: text selected with a drag may end outside, and that closes nothing */
  let inside = false;
  return dialog(
    {
      class: ["fui-modal", look],
      ariaLabelledBy: titleId,
      onclose: () => (open.value = false),
      onclick: (e) => {
        // The dialog itself is only around its content: a click on it is one on the backdrop
        if (e.target === e.currentTarget && !inside) open.value = false;
      },
    },
    (el, onMount) => {
      const words = children();
      // showModal() needs it on the page
      onMount(() => {
        $e(() => {
          if (!open.value) return;
          const press = (e: Event): void => {
            inside = e.target !== el;
          };
          document.addEventListener("mousedown", press, { capture: true });
          onCleanup(() => document.removeEventListener("mousedown", press, { capture: true }));
        });
        $e(() => {
          if (open.value && !el.open) {
            // The focus goes to a button, and nobody would hear the text above it. With fields in it, people get to it themselves.
            const controls = queryAll("a, button, input, select, textarea, summary, [tabindex]", words);
            if (words && controls.ok && controls.value.length === 0) el.setAttribute("aria-describedby", words.id);
            else el.removeAttribute("aria-describedby");
            el.showModal();
          }
          if (!open.value && el.open) el.close();
        });
      });
    },
  );
}
