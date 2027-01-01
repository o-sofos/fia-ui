import type { ProgressProps } from "@fia/ui";
import line from "../demos/progress/line";
import unknown from "../demos/progress/unknown";
import circle from "../demos/progress/circle";
import type { ComponentPage, PropsOf } from "./types";

export const PROGRESS: ComponentPage = {
  slug: "progress",
  name: "Progress",
  intro: "How far something is that takes a while.",
  sections: [
    { id: "line", title: "Basic progress", file: "progress/line", demo: line, text: "Say what is going on, and how far it is. Take it away when it is done, and say so, for example in a Snackbar." },
    { id: "unknown", title: "Nobody knows how long", file: "progress/unknown", demo: unknown, text: "Without a `value` it moves until you take it away." },
    { id: "circle", title: "Circle", file: "progress/circle", demo: circle, text: "`shape: \"circle\"` is for small places. `format` says how far it is in other words than a percentage." },
  ],
  props: {
    label: { type: "string", required: true, text: "What is going on. It is also its name for screen readers." },
    value: { type: "number | undefined | Signal<number | undefined>", text: "How far it is. Left out, nobody knows." },
    max: { type: "number", initial: "100", text: "What `value` is when it is done." },
    shape: { type: "\"line\" | \"circle\"", initial: "\"line\"", text: "What it looks like." },
    format: { type: "(value: number, max: number) => string", text: "How to say how far it is. Without it, as a percentage." },
    labelHidden: { type: "boolean", initial: "false", text: "Whether the label is for screen readers only." },
  } satisfies PropsOf<ProgressProps>,
};
