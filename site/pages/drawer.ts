import type { DrawerProps } from "@fia/ui";
import basic from "../demos/drawer/basic";
import sides from "../demos/drawer/sides";
import filters from "../demos/drawer/filters";
import type { ComponentPage, PropsOf } from "./types";

export const DRAWER: ComponentPage = {
  slug: "drawer",
  name: "Drawer",
  intro: "A panel that comes in from an edge of the window.",
  sections: [
    { id: "basic", title: "Basic drawer", file: "drawer/basic", demo: basic, text: "Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Its close button, Escape and a click outside close it. A link to another page has to close it too." },
    { id: "sides", title: "Which side", file: "drawer/sides", demo: sides, text: "`side` is the edge it comes from." },
    { id: "filters", title: "With fields", file: "drawer/filters", demo: filters, text: "Any content goes in the second argument." },
  ],
  props: {
    title: { type: "string", required: true, text: "What is in it. It is the drawer's name for screen readers." },
    open: { type: "WritableSignal<boolean>", required: true, text: "Whether it is open. Closing it turns the signal false." },
    side: { type: "\"left\" | \"right\" | \"top\" | \"bottom\"", initial: "\"left\"", text: "The edge of the window it comes from." },
    closeLabel: { type: "string", initial: "\"Close\"", text: "What its close button is called." },
  } satisfies PropsOf<DrawerProps>,
};
