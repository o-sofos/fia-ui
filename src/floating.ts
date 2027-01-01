import { $e, onCleanup, untrack, type Signal } from "@fia/core";

/** Between the box and the edge of the window */
const EDGE = 8;
/** A box is never cut shorter than this, or nothing could be read in it */
const LEAST = 80;

/** A side of a control. */
export type Side = "top" | "bottom" | "left" | "right";

/** What {@link float} needs to know. */
export interface Floating {
  /** What the box is next to. */
  readonly anchor: Element;
  /** The box. It has `popover: "manual"`, and `hidden` while `open` is false. */
  readonly box: HTMLElement;
  readonly open: Signal<boolean>;
  /** Where it goes when there is room. Default `"bottom"`. */
  readonly side?: Side;
  /** Above or below: in the middle of its control, or from the same edge. Default `"start"`. */
  readonly align?: "start" | "center";
  /** How far it is from its control. Default 6. */
  readonly gap?: number;
  /** At least as wide as its control. */
  readonly wide?: boolean;
  /** Above or below: how high it gets at most. What doesn't fit scrolls. */
  readonly most?: number;
  /** Runs when it has opened and is in its place. */
  readonly onopen?: () => void;
}

/**
 * Keeps a box next to its control while it is open: above the rest of the
 * page, also in a dialog, and on the other side when there is no room. One that fits on neither the left
 * nor the right goes above or below.
 *
 * Where the browser has no popovers, as in a test's DOM, the box still comes
 * and goes with its `hidden`.
 */
export function float({ anchor, box, open, side = "bottom", align = "start", gap = 6, wide = false, most = Infinity, onopen }: Floating): void {
  const place = (): void => {
    const at = anchor.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    // A phone's keyboard lies over the page, and only this knows how much of it is left
    const view = window.visualViewport;
    const top = view?.offsetTop ?? 0;
    const bottom = view ? top + view.height : clientHeight;
    if (wide) box.style.minWidth = `${at.width}px`;
    box.style.maxWidth = `${clientWidth - 2 * EDGE}px`;

    // scrollHeight is the whole content, also while the box is cut short
    const height = box.scrollHeight + box.offsetHeight - box.clientHeight;
    const width = box.offsetWidth;
    const across = (left: number): string => `${Math.max(EDGE, Math.min(left, clientWidth - EDGE - width))}px`;

    const left = at.left - gap - EDGE;
    const right = clientWidth - at.right - gap - EDGE;
    if ((side === "left" || side === "right") && width <= Math.max(left, right)) {
      const before = side === "left" ? width <= left : width > right;
      const room = clientHeight - 2 * EDGE;
      const tall = Math.min(height, room);
      box.style.maxHeight = `${room}px`;
      box.style.top = `${Math.max(EDGE, Math.min(at.top + (at.height - tall) / 2, clientHeight - EDGE - tall))}px`;
      box.style.left = across(before ? at.left - gap - width : at.right + gap);
      return;
    }

    const above = at.top - top - gap - EDGE;
    const below = bottom - at.bottom - gap - EDGE;
    const needs = Math.min(height, most);
    const up = side === "bottom" ? needs > below && above > below : needs <= above || above >= below;
    const room = Math.min(Math.max(up ? above : below, LEAST), most);
    box.style.maxHeight = `${room}px`;
    box.style.top = `${up ? at.top - gap - Math.min(height, room) : at.bottom + gap}px`;
    const start = getComputedStyle(anchor).direction === "rtl" ? at.right - width : at.left;
    box.style.left = across(align === "center" ? at.left + (at.width - width) / 2 : start);
  };

  $e(() => {
    if (!open.value) return;
    untrack(() => {
      if ("showPopover" in box) box.showPopover();
      place();
      // In any scrolling element, not only the page
      document.addEventListener("scroll", place, { capture: true, passive: true });
      window.addEventListener("resize", place);
      window.visualViewport?.addEventListener("resize", place);
      const sizes = new ResizeObserver(place);
      sizes.observe(box);
      sizes.observe(anchor);
      onCleanup(() => {
        document.removeEventListener("scroll", place, { capture: true });
        window.removeEventListener("resize", place);
        window.visualViewport?.removeEventListener("resize", place);
        sizes.disconnect();
        if ("hidePopover" in box && box.isConnected) box.hidePopover();
      });
      onopen?.();
    });
  });
}

/** Calls `close` for a press outside of `inside`, while `open` is true. */
export function closeOutside(inside: Element, open: Signal<boolean>, close: () => void): void {
  $e(() => {
    if (!open.value) return;
    const press = (e: Event): void => {
      if (e.target instanceof Node && !inside.contains(e.target)) close();
    };
    document.addEventListener("click", press, { capture: true });
    onCleanup(() => document.removeEventListener("click", press, { capture: true }));
  });
}
