import type { RatingProps, StarsProps } from "@fia/ui";
import basic from "../demos/rating/basic";
import stars from "../demos/rating/stars";
import error from "../demos/rating/error";
import type { ComponentPage, PropsOf } from "./types";

export const RATING: ComponentPage = {
  slug: "rating",
  name: "Rating",
  intro: "How good something was, in stars.",
  sections: [
    { id: "basic", title: "Basic rating", file: "rating/basic", demo: basic, text: "They work like radio buttons: Tab goes to the chosen star, and the arrow keys choose another. With 0, none is chosen yet." },
    { id: "stars", title: "What others said", file: "rating/stars", demo: stars, text: "`Stars` only shows a number, also parts of a star. Write the number next to it: not everyone can count them." },
    { id: "error", title: "With an error", file: "rating/error", demo: error, text: "Say what is missing when the form is sent, not before." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to rate. Screen readers say it before the stars." },
    value: { type: "WritableSignal<number>", required: true, text: "How many stars it got, from 1. With 0, none is chosen yet." },
    max: { type: "number", initial: "5", text: "How many stars there are." },
    starLabel: { type: "(stars: number) => string", initial: "4 stars", text: "What screen readers say for a star." },
    helper: { type: "string", text: "Help that is always below it." },
    error: { type: "string | Signal<string>", text: "What is wrong. Empty while nothing is." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether one has to be chosen. The label shows a star." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<RatingProps>,
  also: [{ name: "Stars", props: {
    value: { type: "number | Signal<number>", required: true, text: "How many stars it got. Parts of one show too." },
    max: { type: "number", initial: "5", text: "How many there are." },
    label: { type: "(value: number, max: number) => string", initial: "4.3 of 5 stars", text: "What screen readers say." },
  } satisfies PropsOf<StarsProps> }],
};
