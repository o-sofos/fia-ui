import type { DividerProps } from "@fia/ui";
import basic from "../demos/divider/basic";
import label from "../demos/divider/label";
import vertical from "../demos/divider/vertical";
import type { ComponentPage, PropsOf } from "./types";

export const DIVIDER: ComponentPage = {
  slug: "divider",
  name: "Divider",
  intro: "A line between two parts.",
  sections: [
    { id: "basic", title: "Basic divider", file: "divider/basic", demo: basic, text: "Where a heading starts the next part, no line is needed. Between the items of a List, use its `dividers`." },
    { id: "label", title: "With a word", file: "divider/label", demo: label, text: "The word is part of the page, and screen readers read it." },
    { id: "vertical", title: "From top to bottom", file: "divider/vertical", demo: vertical, text: "`vertical` is for things in a row. It is as high as they are." },
  ],
  props: {
    label: { type: "string", text: "A word or two in the middle of the line." },
    vertical: { type: "boolean", initial: "false", text: "From top to bottom, between things in a row (`display: flex`)." },
  } satisfies PropsOf<DividerProps>,
};
