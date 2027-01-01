import { $, $e, Mut, onCleanup, span } from "@fia/core";
import { float } from "./floating";
import { newId } from "./ids";

/** What {@link Tooltip} takes. */
export interface TooltipProps {
  /** A few words more about the control. Nothing people can't do without: it isn't always seen. */
  readonly text: string;
  /** Where it goes when there is room: otherwise it is on another side. Default `"top"`. */
  readonly side?: "top" | "bottom" | "left" | "right";
}

/** What can have a {@link Tooltip}: something a keyboard gets to. */
export type TooltipControl = HTMLButtonElement | HTMLAnchorElement | HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * A few words about a control, next to it while a pointer is on it or it has
 * the focus. Escape takes them away. Screen readers say them after the
 * control's own name, which it still needs.
 *
 * @param props - the words, and where they go
 * @param control - draws the one control they are about, and returns it
 * @returns the element around the control and the words
 *
 * @example
 * ```ts
 * Tooltip({ text: "Everyone with the link can see it" }, () => Button({ label: "Share", onclick: () => share() }));
 * ```
 */
export function Tooltip(props: TooltipProps, control: () => TooltipControl): HTMLSpanElement {
  const { text, side = "top" } = props;
  const id = newId("tooltip");
  const open = $(Mut(false));
  const show = (): void => {
    open.value = true;
  };
  const hide = (): void => {
    open.value = false;
  };

  return span({
    class: "fui-tooltip-host",
    onfocusin: show,
    onfocusout: hide,
    // The styles wait a moment before they show it, so that nothing pops up under a pointer that only passes
    onmouseenter: show,
    onmouseleave: (e) => {
      // Someone at the keyboard is still reading it
      const now = document.activeElement;
      if (now === null || !e.currentTarget.contains(now) || !now.matches(":focus-visible")) hide();
    },
  }, () => {
    const anchor = control();
    // Its name already says it: once is enough
    if (anchor.getAttribute("aria-label") !== text) {
      const others = anchor.getAttribute("aria-describedby");
      anchor.setAttribute("aria-describedby", others === null ? id : `${others} ${id}`);
    }
    const box = span({ id, role: "tooltip", class: "fui-floating fui-tooltip", popover: "manual", hidden: $(() => !open.value) }, () => {
      span({ class: "fui-tooltip-text", textContent: text });
    });
    // No gap: the box has an empty edge, so that a pointer can get to the words without leaving
    float({ anchor, box, open, side, align: "center", gap: 0 });
    // On the page, not on the control: a pointer may show it while the focus is somewhere else
    $e(() => {
      if (!open.value) return;
      const key = (e: KeyboardEvent): void => {
        if (e.key !== "Escape") return;
        // Only this: not also the dialog it may be in
        e.preventDefault();
        hide();
      };
      document.addEventListener("keydown", key, { capture: true });
      onCleanup(() => document.removeEventListener("keydown", key, { capture: true }));
    });
  });
}
