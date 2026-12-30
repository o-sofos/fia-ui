import type { CardProps } from "@fia/ui";
import basic from "../demos/card/basic";
import link from "../demos/card/link";
import type { ComponentPage, PropsOf } from "./types";

export const CARD: ComponentPage = {
  slug: "card",
  name: "Card",
  intro: "One thing among others: a product, a person, an article.",
  sections: [
    { id: "basic", title: "Basic card", file: "card/basic", demo: basic, text: "A title, a line below it, content, and buttons at the bottom." },
    { id: "link", title: "A card that is a link", file: "card/link", demo: link, text: "With `href`, the whole card can be clicked, and screen readers find one link, named by the title." },
  ],
  props: {
    title: { type: "string", required: true, text: "What the card is about." },
    subtitle: { type: "string", text: "A line below the title." },
    level: { type: "2 | 3 | 4", initial: "2", text: "Which heading the title is: one below the heading the cards are under." },
    href: { type: "string", text: "Where the title leads. The whole card can then be clicked." },
    media: { type: "() => void", text: "Draws a picture across the top." },
    actions: { type: "() => void", text: "Draws buttons at the bottom." },
  } satisfies PropsOf<CardProps>,
};
