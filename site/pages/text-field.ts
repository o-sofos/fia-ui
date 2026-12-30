import type { TextFieldProps } from "@fia/ui";
import basic from "../demos/text-field/basic";
import types from "../demos/text-field/types";
import error from "../demos/text-field/error";
import rows from "../demos/text-field/rows";
import disabled from "../demos/text-field/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const TEXT_FIELD: ComponentPage = {
  slug: "text-field",
  name: "Text Field",
  intro: "A field for text, with its label, help and error.",
  sections: [
    { id: "basic", title: "Basic text field", file: "text-field/basic", demo: basic, text: "The signal holds the text. The label stays visible while typing." },
    { id: "types", title: "Types and help", file: "text-field/types", demo: types, text: "`type` decides the keyboard on a phone, `autocomplete` what the browser can fill in. Put the format to use in `helper`, not in the placeholder, which goes away." },
    { id: "error", title: "Errors", file: "text-field/error", demo: error, text: "Say what to do, not only that something is wrong. Screen readers hear the error when it comes up, and again with the field." },
    { id: "rows", title: "Several lines", file: "text-field/rows", demo: rows, text: "`rows` makes it a field for longer text." },
    { id: "disabled", title: "Disabled", file: "text-field/disabled", demo: disabled, text: "Say why, or how to change it, in `helper`." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to type here. It is the field's name for screen readers." },
    value: { type: "WritableSignal<string>", required: true, text: "The text." },
    type: { type: "\"text\" | \"email\" | \"password\" | \"search\" | \"tel\" | \"url\"", initial: "\"text\"", text: "What kind of text it is." },
    helper: { type: "string", text: "Help that is always there, such as the format to use." },
    error: { type: "string | Signal<string>", text: "What is wrong, as a sentence. Empty while nothing is." },
    rows: { type: "number", text: "Several lines: how many rows to show." },
    placeholder: { type: "string", text: "An example of what to type. It goes away while typing." },
    autocomplete: { type: "AutoFill", text: "What the browser can fill in: \"email\", \"name\", \"new-password\"." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether it has to be filled in. The label shows a star." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<TextFieldProps>,
};
