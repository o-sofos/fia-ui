import type { SkeletonProps } from "@fia/ui";
import load from "../demos/skeleton/load";
import shapes from "../demos/skeleton/shapes";
import type { ComponentPage, PropsOf } from "./types";

export const SKELETON: ComponentPage = {
  slug: "skeleton",
  name: "Skeleton",
  intro: "The outline of what is still loading.",
  sections: [
    { id: "load", title: "In place of the content", file: "skeleton/load", demo: load, text: "Show it where the content will be, and the page doesn't jump when it comes. Screen readers say the label when it takes longer than half a second." },
    { id: "shapes", title: "Shapes", file: "skeleton/shapes", demo: shapes, text: "Lines of text, the rows of a List, a Card, or a picture. Choose what comes closest to the content." },
  ],
  props: {
    label: { type: "string", required: true, text: "What is on its way, for screen readers." },
    shape: { type: "\"text\" | \"list\" | \"card\" | \"picture\"", initial: "\"text\"", text: "What the content will look like." },
    count: { type: "number", initial: "3", text: "How many lines or rows. A picture has none." },
  } satisfies PropsOf<SkeletonProps>,
};
