import type { RadioGroupProps } from "@fia/ui";
import basic from "../demos/radio-group/basic";
import row from "../demos/radio-group/row";
import disabled from "../demos/radio-group/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const RADIO_GROUP: ComponentPage = {
  slug: "radio-group",
  name: "Radio Group",
  intro: "One choice from a few options, all in view.",
  sections: [
    { id: "basic", title: "Basic radio group", file: "radio-group/basic", demo: basic, text: "The signal holds the value of the chosen option. Its type lists the values, so an option it can't hold doesn't compile. The arrow keys move between options." },
    { id: "row", title: "In a row", file: "radio-group/row", demo: row, text: "For a few short options." },
    { id: "disabled", title: "Disabled options", file: "radio-group/disabled", demo: disabled, text: "An option that can't be chosen now stays in view. Say why in its label." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to choose. Screen readers say it before the options." },
    value: { type: "WritableSignal<T>", required: true, text: "The value of the chosen option." },
    options: { type: "readonly Option<T>[]", required: true, text: "What there is to choose from: a value, a label, and whether it is disabled." },
    row: { type: "boolean", initial: "false", text: "Next to each other instead of below." },
    name: { type: "string", text: "Its name in a form that is sent." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether none of it can be changed now." },
  } satisfies PropsOf<RadioGroupProps<string>>,
};
