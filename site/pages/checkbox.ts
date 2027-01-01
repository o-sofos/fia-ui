import type { CheckboxProps } from "@fia/ui";
import basic from "../demos/checkbox/basic";
import all from "../demos/checkbox/all";
import error from "../demos/checkbox/error";
import disabled from "../demos/checkbox/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const CHECKBOX: ComponentPage = {
  slug: "checkbox",
  name: "Checkbox",
  intro: "A box to check: for a choice in a form, or several from a list.",
  sections: [
    { id: "basic", title: "Basic checkbox", file: "checkbox/basic", demo: basic, text: "Pass a signal as `checked`: the box shows it and writes it. A click on the text checks the box too." },
    { id: "all", title: "Some of them checked", file: "checkbox/all", demo: all, text: "A box that stands for several others shows a dash while only some are checked. What it shows is computed, so it says with `onchange` what a press does." },
    { id: "error", title: "Help and errors", file: "checkbox/error", demo: error, text: "Help is always there. An error comes up below the box, and screen readers say it with the box." },
    { id: "disabled", title: "Disabled", file: "checkbox/disabled", demo: disabled, text: "For a choice that can't be made here. Say why in the label." },
  ],
  props: {
    label: { type: "string", required: true, text: "What is on or off." },
    checked: { type: "WritableSignal<boolean> | Signal<boolean>", required: true, text: "Whether it is checked. The box writes it, unless there is an onchange." },
    onchange: { type: "(checked: boolean) => void", text: "What a change does, when checked is computed from something else." },
    indeterminate: { type: "Signal<boolean>", text: "While true it shows a dash." },
    helper: { type: "string", text: "Help that is always there, below it." },
    error: { type: "string | Signal<string>", text: "What is wrong, as a sentence. Empty while nothing is." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether the form can't be sent without it. The label shows a star: say once in the form what it means." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<CheckboxProps>,
};
