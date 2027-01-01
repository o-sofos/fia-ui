import type { StepperProps } from "@fia/ui";
import basic from "../demos/stepper/basic";
import back from "../demos/stepper/back";
import vertical from "../demos/stepper/vertical";
import type { ComponentPage, PropsOf } from "./types";

export const STEPPER: ComponentPage = {
  slug: "stepper",
  name: "Stepper",
  intro: "Where people are in several steps.",
  sections: [
    { id: "basic", title: "Basic stepper", file: "stepper/basic", demo: basic, text: "`step` is the one people are on, from 1. Show that step's part yourself, and move the focus to its heading. One more than there are steps means that all are done. Where it is narrow, the steps are below each other." },
    { id: "back", title: "Going back", file: "stepper/back", demo: back, text: "With `onback`, the steps that are done are buttons. The ones to come aren't: people get there by finishing this one." },
    { id: "vertical", title: "Below each other", file: "stepper/vertical", demo: vertical, text: "`vertical` leaves room for a longer `text`." },
  ],
  props: {
    label: { type: "string", required: true, text: "What the steps are for, for screen readers." },
    steps: { type: "{ label: string; text?: string }[]", required: true, text: "The steps, in order." },
    step: { type: "number | Signal<number>", required: true, text: "The step people are on, from 1." },
    onback: { type: "(step: number) => void", text: "Goes back to a step that is done. With it, those steps are buttons." },
    vertical: { type: "boolean", initial: "false", text: "Below each other, also where there is room." },
    doneLabel: { type: "string", initial: "\"Done\"", text: "What screen readers say before a step that is done." },
    stepLabel: { type: "(step: number, steps: number) => string", text: "How to say where people are. Without it, \"Step 2 of 3\"." },
  } satisfies PropsOf<StepperProps>,
};
