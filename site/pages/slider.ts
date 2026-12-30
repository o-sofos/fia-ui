import type { SliderProps } from "@fia/ui";
import basic from "../demos/slider/basic";
import format from "../demos/slider/format";
import disabled from "../demos/slider/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const SLIDER: ComponentPage = {
  slug: "slider",
  name: "Slider",
  intro: "A number from a range, when about right is good enough. For an exact number, use a field.",
  sections: [
    { id: "basic", title: "Basic slider", file: "slider/basic", demo: basic, text: "Drag it, click on it, or use the arrow keys, Home, End, Page Up and Page Down." },
    { id: "format", title: "Range and format", file: "slider/format", demo: format, text: "`min`, `max` and `step` set the range. `format` says the number the way people read it, on the screen and to screen readers." },
    { id: "disabled", title: "Disabled", file: "slider/disabled", demo: disabled, text: "The value stays in view and can't be changed." },
  ],
  props: {
    label: { type: "string", required: true, text: "What it sets. It is the slider's name for screen readers." },
    value: { type: "WritableSignal<number>", required: true, text: "The number." },
    min: { type: "number", initial: "0", text: "The lowest." },
    max: { type: "number", initial: "100", text: "The highest." },
    step: { type: "number", initial: "1", text: "How far one step goes." },
    format: { type: "(value: number) => string", initial: "String", text: "How to say the number." },
    name: { type: "string", text: "Its name in a form that is sent." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<SliderProps>,
};
