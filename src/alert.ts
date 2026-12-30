import { Show, button, div, p, svg, svgPath, type MaybeSignal, type WritableSignal } from "@fia/core";

/** What kind of message an {@link Alert} is. */
export type Severity = "info" | "success" | "warning" | "error";

/** What {@link Alert} takes. */
export interface AlertProps {
  /** The message. Say what kind it is in words: the color and the icon don't reach everyone. */
  readonly text: MaybeSignal<string>;
  /** A short line above the message. */
  readonly title?: string;
  /** What kind of message it is. Warnings and errors interrupt a screen reader, the others wait. Default `"info"`. */
  readonly severity?: Severity;
  /** Whether it shows. With it, the alert has a button that closes it. */
  readonly open?: WritableSignal<boolean>;
  /** What the button that closes it is called. Default `"Close"`. */
  readonly closeLabel?: string;
}

const ICONS: Readonly<Record<Severity, string>> = {
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",
  success: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.5l2.7 2.7L16 9.5",
  warning: "M12 4 2.8 20h18.4L12 4ZM12 10v4.5M12 17.2h.01",
  error: "M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5ZM12 8v5M12 16.2h.01",
};

const Icon = (d: string) =>
  svg({ class: "fui-icon", ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });

/**
 * A message in the page: how something went, or what to know first. When
 * `open` turns true, screen readers say it.
 *
 * @param props - the message, what kind it is, and whether it can be closed
 * @returns the element the message is in, which stays when the message is closed
 *
 * @example
 * ```ts
 * const saved = $(Mut(false));
 * Alert({ severity: "success", text: "Your changes are saved.", open: saved });
 * ```
 */
export function Alert(props: AlertProps): HTMLDivElement {
  const { text, title, severity = "info", open, closeLabel = "Close" } = props;
  // Always on the page: screen readers say only what changes inside it
  const region = div({ class: "fui-alert-region", role: severity === "warning" || severity === "error" ? "alert" : "status", tabIndex: -1 }, () => {
    const message = (): void => {
      div({ class: ["fui-alert", `fui-${severity === "info" ? "primary" : severity}`] }, () => {
        Icon(ICONS[severity]);
        div({ class: "fui-alert-text" }, () => {
          if (title !== undefined) p({ class: "fui-alert-title", textContent: title });
          p(text);
        });
        if (open) {
          button({ type: "button", class: "fui-close", ariaLabel: closeLabel, onclick: () => {
            open.value = false;
            // The button is gone: stay where it was
            region.focus();
          } }, () => {
            Icon("M18 6 6 18M6 6l12 12");
          });
        }
      });
    };
    if (open) Show(open, message);
    else message();
  });
  return region;
}
