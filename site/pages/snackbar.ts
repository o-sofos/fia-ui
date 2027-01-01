import type { SnackbarProps } from "@fia/ui";
import basic from "../demos/snackbar/basic";
import action from "../demos/snackbar/action";
import type { ComponentPage, PropsOf } from "./types";

export const SNACKBAR: ComponentPage = {
  slug: "snackbar",
  name: "Snackbar",
  intro: "A short message about what just happened.",
  sections: [
    { id: "basic", title: "Basic snackbar", file: "snackbar/basic", demo: basic, text: "Set the signal to true to show it. It goes by itself after the time it takes to read, and waits while a pointer is on it. Screen readers say it, and the focus stays where it is. One is enough for a whole app: change its text. What people have to know belongs in an Alert or a Dialog." },
    { id: "action", title: "With something to do", file: "snackbar/action", demo: action, text: "With an `action` it stays until it is used or closed. Not everyone gets to a button in a few seconds. Without an action, `stay` does the same: use it when people can ask your app for more time." },
  ],
  props: {
    text: { type: "string | Signal<string>", required: true, text: "What happened, in one short sentence." },
    open: { type: "WritableSignal<boolean>", required: true, text: "Whether it shows. It turns false when the message goes." },
    action: { type: "{ label: string; onclick: () => void }", text: "Something to do about it, such as \"Undo\"." },
    stay: { type: "boolean", initial: "false", text: "Whether it stays until it is closed, with a button for that." },
    closeLabel: { type: "string", initial: "\"Close\"", text: "What the button that closes it is called. Only a snackbar with an `action` or `stay` has one." },
  } satisfies PropsOf<SnackbarProps>,
};
