import { $, $e, Mut, Show, button, div, isSignal, onCleanup, p, queryAll, type MaybeSignal, type WritableSignal } from "@fia/core";
import { CLOSE, Icon } from "./icon";

/** What {@link Snackbar} takes. */
export interface SnackbarProps {
  /** What happened, in one short sentence. */
  readonly text: MaybeSignal<string>;
  /** Whether it shows. Without an `action` or `stay` it turns false by itself, after the time it takes to read. */
  readonly open: WritableSignal<boolean>;
  /** Something to do about it, such as "Undo". It then stays until it is used or closed: nobody can press what is gone. */
  readonly action?: {
    /** What the button says. */
    readonly label: string;
    /** What it does. The message closes too. */
    readonly onclick: () => void;
  };
  /** Whether it stays until it is closed, with a button for that: for who needs more time, or a message that matters. */
  readonly stay?: boolean;
  /** What the button that closes it is called. Default `"Close"`. */
  readonly closeLabel?: string;
}

/** Time to notice it, and then to read it slowly */
const time = (text: string): number => 4000 + 80 * text.length;
/** How long a screen reader needs to find out that the element is in its new place */
const SETTLE = 150;

/** The dialogs that make the rest of the page dead: nothing outside of the top one can be pressed or heard */
const modals = (): readonly HTMLDialogElement[] => {
  const dialogs = queryAll("dialog[open]");
  return dialogs.ok ? dialogs.value.filter((el) => el.matches(":modal")) : [];
};

/**
 * A short message at the bottom of the window about what just happened. Screen
 * readers say it, and the focus stays where it is. What people have to know or
 * answer belongs in an `Alert` or a `Dialog`.
 *
 * One is enough for a whole app: put it in once, and change its text.
 *
 * @param props - what it says, the signal that shows it, and what can be done about it
 * @returns the element the message is in, which stays when the message is gone
 *
 * @example
 * ```ts
 * const sent = $(Mut(false));
 * Button({ label: "Send", onclick: () => { send(); sent.value = true; } });
 * Snackbar({ text: "Your message is sent.", open: sent });
 * ```
 */
export function Snackbar(props: SnackbarProps): HTMLDivElement {
  const { text, open, action, stay = false, closeLabel = "Close" } = props;
  const closable = action !== undefined || stay;
  /** Where the focus was before it came to one of the buttons */
  let before: HTMLElement | undefined;
  /** The message, while it shows */
  let message: HTMLElement | undefined;
  /** Holds its place on the page while it is in a dialog */
  const home = document.createComment("snackbar");
  /** False for a moment after it has moved: words that come in together with the element aren't said */
  const ready = $(Mut(true));

  // Always on the page: screen readers say only what changes inside it
  const region = div({
    class: "fui-snackbar-region",
    role: "status",
    tabIndex: -1,
    onfocusin: (e) => {
      if (e.relatedTarget instanceof HTMLElement && !e.currentTarget.contains(e.relatedTarget)) before = e.relatedTarget;
    },
  }, () => {
    Show(open, () => {
      div({ class: "fui-snackbar", popover: "manual" }, (box, onMount) => {
        message = box;
        p({ class: "fui-snackbar-text", textContent: $(() => (ready.value ? (isSignal(text) ? text.value : text) : "")) });
        if (closable) {
          const done = (): void => {
            // The buttons are about to go: back to where people were
            if (before?.isConnected) before.focus();
            else region.focus();
            open.value = false;
          };
          if (action) {
            button({ type: "button", class: "fui-snackbar-action", textContent: action.label, onclick: () => {
              done();
              action.onclick();
            } });
          }
          button({ type: "button", class: "fui-close", ariaLabel: closeLabel, onclick: done }, () => {
            Icon(CLOSE);
          });
        }
        // Above everything. It can't be shown before it is on the page.
        onMount(() => {
          if ("showPopover" in box) box.showPopover();
        });
      });
    });
  });

  // Into the dialog that covers the page, and out again: also when one opens, or closes, while the message is there
  $e(() => {
    if (!open.value) return;
    /** Whether `home` holds its place */
    let away = false;
    /** In the order they opened, which the page doesn't tell */
    let dialogs = modals();
    /** Runs until the message is said */
    let timer: ReturnType<typeof setTimeout> | undefined;
    const settle = (): void => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        timer = undefined;
        ready.value = true;
      }, SETTLE);
    };
    const back = (): void => {
      // Without a place to go back to, as when its part of the page is gone, it goes too
      region.remove();
      home.replaceWith(region);
      away = false;
    };
    const follow = (): void => {
      const now = modals();
      dialogs = [...dialogs.filter((el) => now.includes(el)), ...now.filter((el) => !dialogs.includes(el))];
      const top = dialogs.at(-1);
      if (top && !top.contains(away ? home : region)) {
        if (region.parentNode === top) return;
        if (!away) region.replaceWith(home);
        away = true;
        top.append(region);
      } else if (away) back();
      else return;
      // What was said already isn't said again
      if (timer !== undefined) {
        ready.value = false;
        settle();
      }
      // It left the top layer with the move, and comes back above the dialog
      if (message?.isConnected && "showPopover" in message && !message.matches(":popover-open")) message.showPopover();
    };
    settle();
    follow();
    const changes = new MutationObserver(follow);
    // `childList` for a dialog that is taken off the page while it is open
    changes.observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] });
    onCleanup(() => {
      changes.disconnect();
      clearTimeout(timer);
      ready.value = true;
      if (away) back();
    });
  });

  if (!closable) {
    $e(() => {
      if (!open.value) return;
      const end = (): void => {
        // In another tab or window nobody reads it: the time starts when they are back
        if (document.hidden) timer = setTimeout(end, time(isSignal(text) ? text.peek() : text));
        // A pointer rests on it: someone is still reading. Ask the message: above the page, its hover isn't the region's too.
        else if (message?.matches(":hover")) timer = setTimeout(end, 1000);
        else open.value = false;
      };
      // From the start again when the text changes
      let timer = setTimeout(end, time(isSignal(text) ? text.value : text));
      onCleanup(() => clearTimeout(timer));
    });
  }
  return region;
}
