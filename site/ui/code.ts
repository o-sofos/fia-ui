import { $, Mut, button, code, div, pre, span } from "@fia/core";
import { tokenize } from "../lib/highlight";

/** Copies `text`, and says so */
export function CopyButton(text: string) {
  const copied = $(Mut(false));
  return button({
    type: "button",
    class: "demo-btn",
    textContent: $(() => (copied.value ? "Copied" : "Copy")),
    onclick: () => {
      void navigator.clipboard?.writeText(text).then(() => {
        copied.value = true;
        setTimeout(() => (copied.value = false), 1500);
      });
    },
  });
}

/** Highlighted TypeScript. A keyboard can scroll it: it takes the focus. */
export function Code(text: string, name: string) {
  return div({ class: "code", tabIndex: 0, role: "group", ariaLabel: name }, () => {
    pre(() => {
      code(() => {
        for (const t of tokenize(text.trimEnd(), "ts")) span({ class: t.cls === "" ? "" : `tok-${t.cls}`, textContent: t.text });
      });
    });
  });
}
