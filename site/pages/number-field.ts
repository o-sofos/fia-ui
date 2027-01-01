import type { NumberFieldProps } from "@fia/ui";
import basic from "../demos/number-field/basic";
import decimals from "../demos/number-field/decimals";
import error from "../demos/number-field/error";
import disabled from "../demos/number-field/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const NUMBER_FIELD: ComponentPage = {
  slug: "number-field",
  name: "Number Field",
  intro: "An exact number, typed or stepped.",
  sections: [
    { id: "basic", title: "Basic number field", file: "number-field/basic", demo: basic, text: "Type it, or use the buttons or the arrow keys. The signal holds the number, and `undefined` while the field is empty." },
    { id: "decimals", title: "Steps", file: "number-field/decimals", demo: decimals, text: "`step` is how far one press goes. Say the unit in the label." },
    { id: "error", title: "Errors", file: "number-field/error", demo: error, text: "It doesn't change what someone typed: a number that changes by itself is easy to miss. Check it, and say in `error` what fits." },
    { id: "disabled", title: "Disabled", file: "number-field/disabled", demo: disabled, text: "Say why, or how to change it, in `helper`." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to count or measure, with its unit. It is the field's name for screen readers." },
    value: { type: "WritableSignal<number | undefined>", required: true, text: "The number, or `undefined` while the field is empty. It holds what is typed, also when that is out of range." },
    min: { type: "number", text: "The lowest the buttons and the arrow keys go to." },
    max: { type: "number", text: "The highest the buttons and the arrow keys go to." },
    step: { type: "number", initial: "1", text: "How far one press goes, counted from `min`." },
    helper: { type: "string", text: "Help that is always there, such as the range." },
    error: { type: "string | Signal<string>", text: "What is wrong, as a sentence. Empty while nothing is." },
    increaseLabel: { type: "string", text: "What the + button is called. Without it, \"Increase\" and the label." },
    decreaseLabel: { type: "string", text: "What the − button is called. Without it, \"Decrease\" and the label." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether it has to be filled in. The label shows a star." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<NumberFieldProps>,
};
