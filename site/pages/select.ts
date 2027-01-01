import type { SelectProps } from "@fia/ui";
import basic from "../demos/select/basic";
import error from "../demos/select/error";
import disabled from "../demos/select/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const SELECT: ComponentPage = {
  slug: "select",
  name: "Select",
  intro: "One choice from a list that opens. For up to about five options, a Radio Group shows them all at once.",
  sections: [
    { id: "basic", title: "Basic select", file: "select/basic", demo: basic, text: "It is the browser's own select, so it works as people know it, also on a phone." },
    { id: "error", title: "Help and errors", file: "select/error", demo: error, text: "Help is always there. An error comes up below the field, and screen readers say it with the field." },
    { id: "disabled", title: "Disabled", file: "select/disabled", demo: disabled, text: "`disabled` takes a signal, so another choice can turn the field on." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to choose. It is the field's name for screen readers." },
    value: { type: "WritableSignal<T>", required: true, text: "The value of the chosen option." },
    options: { type: "readonly Option<T>[]", required: true, text: "What there is to choose from: a value, a label, and whether it is disabled." },
    helper: { type: "string", text: "Help that is always there, such as the format to use." },
    error: { type: "string | Signal<string>", text: "What is wrong, as a sentence. Empty while nothing is." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether something has to be chosen. The label shows a star: say once in the form what it means." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<SelectProps<string>>,
};
