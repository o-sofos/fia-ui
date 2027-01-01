import type { RadioGroupProps } from "@fia/ui";
import basic from "../demos/radio-group/basic";
import row from "../demos/radio-group/row";
import error from "../demos/radio-group/error";
import disabled from "../demos/radio-group/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const RADIO_GROUP: ComponentPage = {
  slug: "radio-group",
  name: "Radio Group",
  intro: "One choice from a few options, all in view.",
  sections: [
    { id: "basic", title: "Basic radio group", file: "radio-group/basic", demo: basic, text: "The signal holds the value of the chosen option. Its type lists the values, so an option it can't hold doesn't compile. The arrow keys move between options." },
    { id: "row", title: "In a row", file: "radio-group/row", demo: row, text: "For a few short options." },
    { id: "error", title: "Help and errors", file: "radio-group/error", demo: error, text: "Help is always there. An error comes up below the options, and screen readers say it with the group." },
    { id: "disabled", title: "Disabled options", file: "radio-group/disabled", demo: disabled, text: "An option that can't be chosen now stays in view. Say why in its label." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to choose. Screen readers say it before the options." },
    value: { type: "WritableSignal<T>", required: true, text: "The value of the chosen option." },
    options: { type: "readonly Option<T>[]", required: true, text: "What there is to choose from: a value, a label, and whether it is disabled." },
    row: { type: "boolean", initial: "false", text: "Next to each other instead of below." },
    helper: { type: "string", text: "Help that is always there, below it." },
    error: { type: "string | Signal<string>", text: "What is wrong, as a sentence. Empty while nothing is." },
    required: { type: "boolean", initial: "false", text: "Whether one has to be chosen. The label shows a star: say once in the form what it means." },
    name: { type: "string", text: "Its name in a form that is sent." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether none of it can be changed now." },
  } satisfies PropsOf<RadioGroupProps<string>>,
};
