import type { BadgeProps } from "@fia/ui";
import basic from "../demos/badge/basic";
import max from "../demos/badge/max";
import type { ComponentPage, PropsOf } from "./types";

export const BADGE: ComponentPage = {
  slug: "badge",
  name: "Badge",
  intro: "A small number on the corner of something.",
  sections: [
    { id: "basic", title: "Basic badge", file: "badge/basic", demo: basic, text: "`label` says what is counted, for screen readers. At 0 the badge is gone." },
    { id: "max", title: "Large numbers, and a dot", file: "badge/max", demo: max, text: "After `max` it shows a plus. `dot` shows no number at all; the label still says what it means." },
  ],
  props: {
    count: { type: "number | Signal<number>", required: true, text: "How many. At 0 the badge is gone." },
    label: { type: "(count: number) => string", required: true, text: "What is counted, for screen readers." },
    max: { type: "number", initial: "99", text: "The highest number it shows." },
    dot: { type: "boolean", initial: "false", text: "A dot in place of the number." },
    color: { type: "Color", initial: "\"error\"", text: "Its color." },
  } satisfies PropsOf<BadgeProps>,
};
