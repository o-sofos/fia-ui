import type { DialogProps } from "@fia/ui";
import confirm from "../demos/dialog/confirm";
import form from "../demos/dialog/form";
import type { ComponentPage, PropsOf } from "./types";

export const DIALOG: ComponentPage = {
  slug: "dialog",
  name: "Dialog",
  intro: "A window over the page that has to be answered or closed first.",
  sections: [
    { id: "confirm", title: "Asking first", file: "dialog/confirm", demo: confirm, text: "Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Escape and a click outside close it. Name the buttons after what they do, not Yes and No." },
    { id: "form", title: "With a form", file: "dialog/form", demo: form, text: "Any content goes in the second argument. Without `actions` there is a button that closes it, as not everyone has an Escape key." },
  ],
  props: {
    title: { type: "string", required: true, text: "What it is about or asks. It is the dialog's name for screen readers." },
    open: { type: "WritableSignal<boolean>", required: true, text: "Whether it is open. Closing it turns the signal false." },
    actions: { type: "() => void", text: "Draws the buttons at the bottom. Put the one that changes nothing first: it gets the focus. Without them, the dialog has a button that closes it." },
    closeLabel: { type: "string", initial: "\"Close\"", text: "What that button is called." },
  } satisfies PropsOf<DialogProps>,
};
