import type { ListItemProps, ListProps } from "@fia/ui";
import basic from "../demos/list/basic";
import links from "../demos/list/links";
import actions from "../demos/list/actions";
import type { ComponentPage, PropsOf } from "./types";

export const LIST: ComponentPage = {
  slug: "list",
  name: "List",
  intro: "Things below each other.",
  sections: [
    { id: "basic", title: "Basic list", file: "list/basic", demo: basic, text: "A `ListItem` for each thing. `text` is a second line, and `start` draws an icon or an Avatar." },
    { id: "links", title: "Links", file: "list/links", demo: links, text: "With `href`, all of an item is a link. `current` marks the page people are on. Put the pages of a site in a `nav` with a name." },
    { id: "actions", title: "Things to press", file: "list/actions", demo: actions, text: "With `onclick`, all of an item is a button. What `end` draws is next to it and not in it, so it can have a button of its own. `dividers` draws lines between the items." },
  ],
  props: {
    label: { type: "string", text: "What is in it, for screen readers. Not needed right below a heading that says it." },
    dividers: { type: "boolean", initial: "false", text: "Whether there is a line between the items." },
  } satisfies PropsOf<ListProps>,
  also: [{ name: "ListItem", props: {
    label: { type: "string | Signal<string>", required: true, text: "What it is." },
    text: { type: "string | Signal<string>", text: "A second line about it." },
    start: { type: "() => void", text: "Draws an icon or an Avatar before the label. Screen readers skip it." },
    end: { type: "() => void", text: "Draws what belongs to it at the end, such as a button." },
    href: { type: "string", text: "Where it leads. All of it is a link then." },
    current: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it is the page people are on. Only with `href`." },
    onclick: { type: "() => void", text: "What a press does. All of it is a button then." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be pressed. Only with `onclick`." },
  } satisfies PropsOf<ListItemProps> }],
};
