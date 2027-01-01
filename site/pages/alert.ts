import type { AlertProps } from "@fia/ui";
import severity from "../demos/alert/severity";
import title from "../demos/alert/title";
import close from "../demos/alert/close";
import type { ComponentPage, PropsOf } from "./types";

export const ALERT: ComponentPage = {
  slug: "alert",
  name: "Alert",
  intro: "A message in the page: how something went, or what to know first.",
  sections: [
    { id: "severity", title: "Severity", file: "alert/severity", demo: severity, text: "Four kinds, each with its own color and icon. Screen readers say the kind in words, which `severityLabel` changes." },
    { id: "title", title: "With a title", file: "alert/title", demo: title, text: "A title for a message that takes more than a line." },
    { id: "close", title: "Opening and closing", file: "alert/close", demo: close, text: "With `open`, the alert shows while the signal is true and has a button that closes it. Screen readers say the message when it comes up." },
  ],
  props: {
    text: { type: "string | Signal<string>", required: true, text: "The message." },
    title: { type: "string", text: "A short line above the message." },
    severity: { type: "\"info\" | \"success\" | \"warning\" | \"error\"", initial: "\"info\"", text: "What kind it is. Warnings and errors interrupt a screen reader, the others wait." },
    severityLabel: { type: "string", text: "What kind it is in words, for screen readers. Without it: \"Information\", \"Success\", \"Warning\" or \"Error\"." },
    open: { type: "WritableSignal<boolean>", text: "Whether it shows. With it, the alert has a button that closes it." },
    closeLabel: { type: "string", initial: "\"Close\"", text: "What that button is called." },
  } satisfies PropsOf<AlertProps>,
};
