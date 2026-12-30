import type { SwitchProps } from "@fia/ui";
import basic from "../demos/switch/basic";
import effect from "../demos/switch/effect";
import disabled from "../demos/switch/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const SWITCH: ComponentPage = {
  slug: "switch",
  name: "Switch",
  intro: "A setting that is on or off, and changes at once. In a form that is sent later, use a Checkbox.",
  sections: [
    { id: "basic", title: "Basic switch", file: "switch/basic", demo: basic, text: "The label says what is on or off, and stays the same in both states." },
    { id: "effect", title: "At once", file: "switch/effect", demo: effect, text: "A switch does what it says right away: there is no button to save it." },
    { id: "disabled", title: "Disabled", file: "switch/disabled", demo: disabled, text: "For a setting that can't be changed here." },
  ],
  props: {
    label: { type: "string", required: true, text: "What is on or off." },
    checked: { type: "WritableSignal<boolean>", required: true, text: "Whether it is on." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<SwitchProps>,
};
