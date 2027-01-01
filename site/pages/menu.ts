import type { MenuProps } from "@fia/ui";
import basic from "../demos/menu/basic";
import icon from "../demos/menu/icon";
import links from "../demos/menu/links";
import disabled from "../demos/menu/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const MENU: ComponentPage = {
  slug: "menu",
  name: "Menu",
  intro: "A button that opens a list of things to do.",
  sections: [
    { id: "basic", title: "Basic menu", file: "menu/basic", demo: basic, text: "The arrow keys, Home, End and the first letter of a line move in it. Escape closes it and returns to the button. To choose a value, use a Select." },
    { id: "icon", title: "Behind an icon", file: "menu/icon", demo: icon, text: "`icon` takes the place of the label, which is then the button's name for screen readers. In a list, say which item it is about." },
    { id: "links", title: "Links", file: "menu/links", demo: links, text: "A line with an `href` leads to a page, and opens in a new tab like any link." },
    { id: "disabled", title: "Disabled lines", file: "menu/disabled", demo: disabled, text: "A line that can't be used now stays in the menu, so people know that it exists." },
  ],
  props: {
    label: { type: "string", required: true, text: "What the button says, or its name for screen readers when it has an icon." },
    items: { type: "MenuItem[]", required: true, text: "The lines: a `label` with an `onclick` or an `href`, and maybe an `icon`, `disabled` and `color: \"error\"`." },
    icon: { type: "() => void", text: "Draws an icon in place of the label." },
    variant: { type: "\"contained\" | \"outlined\" | \"text\"", initial: "\"outlined\"", text: "How much the button stands out. With an icon, the default is \"text\"." },
    color: { type: "Color", initial: "\"neutral\"", text: "The button's color." },
    size: { type: "\"small\" | \"medium\" | \"large\"", initial: "\"medium\"", text: "The button's size." },
  } satisfies PropsOf<MenuProps>,
};
