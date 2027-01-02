import type { CheckboxGroupProps } from "@fia/ui";
import basic from "../demos/checkbox-group/basic";
import row from "../demos/checkbox-group/row";
import error from "../demos/checkbox-group/error";
import type { ComponentPage, PropsOf } from "./types";

export const CHECKBOX_GROUP: ComponentPage = {
  slug: "checkbox-group",
  name: "Checkbox Group",
  intro: "Any number of choices from a few.",
  sections: [
    { id: "basic", title: "Basic checkbox group", file: "checkbox-group/basic", demo: basic, text: "An array can't be in a signal of its own, so keep it in a store: `value` reads it, and `onchange` writes it. For exactly one choice, use a Radio Group." },
    { id: "row", title: "In a row", file: "checkbox-group/row", demo: row, text: "Next to each other, when the labels are short." },
    { id: "error", title: "With an error", file: "checkbox-group/error", demo: error, text: "Nothing in a browser says that a group needs at least one. Say it in `helper`, and in `error` when the form is sent." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to choose. Screen readers say it before the options." },
    value: { type: "() => readonly T[]", required: true, text: "Reads the values of the checked options." },
    onchange: { type: "(value: T[]) => void", required: true, text: "Keeps them after a change." },
    options: { type: "readonly Option<T>[]", required: true, text: "What there is to choose from: a `value`, a `label`, and maybe `disabled`." },
    row: { type: "boolean", initial: "false", text: "Next to each other instead of below." },
    helper: { type: "string", text: "Help that is always below it." },
    error: { type: "string | Signal<string>", text: "What is wrong. Empty while nothing is." },
    name: { type: "string", text: "Its name in a form that is sent: one entry for each checked option." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether none of it can be changed now." },
  } satisfies PropsOf<CheckboxGroupProps<string>>,
};
