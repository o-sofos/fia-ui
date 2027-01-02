import type { BottomNavigationLink, BottomNavigationProps } from "@fia/ui";
import basic from "../demos/bottom-navigation/basic";
import type { ComponentPage, PropsOf } from "./types";

export const BOTTOM_NAVIGATION: ComponentPage = {
  slug: "bottom-navigation",
  name: "Bottom Navigation",
  intro: "The main pages, where a thumb gets to them.",
  imports: ["BottomNavigation"],
  sections: [
    { id: "basic", title: "Basic bottom navigation", file: "bottom-navigation/basic", demo: basic, text: "Three to five pages, each with an icon and a word. Put it last in `body()`, outside of `main()`, and make it `sticky` to keep it in view. On a wide window, use an App Bar. When a page has both, give them different names." },
  ],
  props: {
    links: { type: "readonly BottomNavigationLink[]", required: true, text: "The main pages: three to five." },
    sticky: { type: "boolean", initial: "false", text: "Whether it stays at the bottom of the window while the page scrolls." },
    label: { type: "string", initial: "Main", text: "What the links are, for screen readers." },
  } satisfies PropsOf<BottomNavigationProps>,
  also: [{ name: "BottomNavigationLink", props: {
    label: { type: "string", required: true, text: "What the page is called, in a word." },
    href: { type: "string", required: true, text: "Its address." },
    icon: { type: "() => void", required: true, text: "Draws its icon, 24 by 24 pixels. Screen readers skip it." },
    current: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it is the page people are on." },
  } satisfies PropsOf<BottomNavigationLink> }],
};
