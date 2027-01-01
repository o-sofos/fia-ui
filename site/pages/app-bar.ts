import type { AppBarProps } from "@fia/ui";
import basic from "../demos/app-bar/basic";
import actions from "../demos/app-bar/actions";
import type { ComponentPage, PropsOf } from "./types";

export const APP_BAR: ComponentPage = {
  slug: "app-bar",
  name: "App Bar",
  intro: "The bar at the top of every page.",
  sections: [
    { id: "basic", title: "Basic app bar", file: "app-bar/basic", demo: basic, text: "The name of the site and its main pages. Put it first in `body()`, outside of `main()`. `current` marks the page people are on, or the part it is in." },
    { id: "actions", title: "In a narrow place", file: "app-bar/actions", demo: actions, text: "Where the links have no room, a button opens them in a Drawer. `actions` draws what is at the end, and `logo` what is before the title." },
  ],
  props: {
    title: { type: "string", required: true, text: "What the site or app is called." },
    href: { type: "string", text: "Where the title leads, usually the front page." },
    logo: { type: "() => void", text: "Draws a logo before the title. Give it `ariaHidden: true`, or `alt: \"\"`." },
    links: { type: "{ label: string; href: string; current?: boolean | Signal<boolean> }[]", text: "The main pages." },
    actions: { type: "() => void", text: "Draws buttons at the end." },
    sticky: { type: "boolean", initial: "false", text: "Whether it stays at the top while the page scrolls." },
    linksLabel: { type: "string", initial: "\"Main\"", text: "What the links are, for screen readers." },
    menuLabel: { type: "string", initial: "\"Menu\"", text: "What the button for the links is called, and the title above them." },
  } satisfies PropsOf<AppBarProps>,
};
