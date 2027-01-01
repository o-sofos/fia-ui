import type { LinkProps } from "@fia/ui";
import basic from "../demos/link/basic";
import button from "../demos/link/button";
import newTab from "../demos/link/new-tab";
import type { ComponentPage, PropsOf } from "./types";

export const LINK: ComponentPage = {
  slug: "link",
  name: "Link",
  intro: "Words that lead somewhere.",
  sections: [
    { id: "basic", title: "In text", file: "link/basic", demo: basic, text: "It is underlined, so that nobody needs an eye for colors to find it. Its words say where it leads, also without the sentence around them." },
    { id: "button", title: "Like a button", file: "link/button", demo: button, text: "`variant` makes it look like a Button. It still is a link: people can copy it or open it in a new tab. For something that happens on the page, use a Button." },
    { id: "new-tab", title: "In a new tab", file: "link/new-tab", demo: newTab, text: "An arrow shows it, and screen readers say it. Use it only where leaving the page would lose something: the Back button doesn't work in a new tab." },
  ],
  props: {
    label: { type: "string | Signal<string>", required: true, text: "What it leads to, in words that make sense on their own." },
    href: { type: "string", required: true, text: "The address." },
    variant: { type: "\"inline\" | \"contained\" | \"outlined\" | \"text\"", initial: "\"inline\"", text: "Underlined words, or a button." },
    color: { type: "\"primary\" | \"neutral\" | \"success\" | \"warning\" | \"error\"", initial: "\"primary\"", text: "Its color." },
    size: { type: "\"small\" | \"medium\" | \"large\"", initial: "\"medium\"", text: "Its size, when it looks like a button." },
    newTab: { type: "boolean", initial: "false", text: "Whether it opens in a new tab." },
    newTabLabel: { type: "string", initial: "\"opens in a new tab\"", text: "What screen readers say after the label then." },
  } satisfies PropsOf<LinkProps>,
};
