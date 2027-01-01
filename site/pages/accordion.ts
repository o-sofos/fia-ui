import type { AccordionProps } from "@fia/ui";
import basic from "../demos/accordion/basic";
import group from "../demos/accordion/group";
import signal from "../demos/accordion/signal";
import type { ComponentPage, PropsOf } from "./types";

export const ACCORDION: ComponentPage = {
  slug: "accordion",
  name: "Accordion",
  intro: "A title that opens to show more.",
  sections: [
    { id: "basic", title: "Basic accordion", file: "accordion/basic", demo: basic, text: "What is inside goes in the second argument. The browser's own search finds text in a closed one, and opens it." },
    { id: "group", title: "One at a time", file: "accordion/group", demo: group, text: "Accordions with the same `group` close each other." },
    { id: "signal", title: "From outside", file: "accordion/signal", demo: signal, text: "Pass a signal as `open` to follow it and change it." },
  ],
  props: {
    title: { type: "string", required: true, text: "The line that is always there." },
    open: { type: "boolean | WritableSignal<boolean>", initial: "false", text: "Whether the rest shows: how it starts, or a signal to follow and change." },
    level: { type: "2 | 3 | 4", text: "Makes the title a heading, so that screen readers find it among the headings." },
    group: { type: "string", text: "Accordions with the same group open one at a time." },
  } satisfies PropsOf<AccordionProps>,
};
