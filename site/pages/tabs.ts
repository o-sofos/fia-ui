import type { TabsProps } from "@fia/ui";
import basic from "../demos/tabs/basic";
import signal from "../demos/tabs/signal";
import type { ComponentPage, PropsOf } from "./types";

export const TABS: ComponentPage = {
  slug: "tabs",
  name: "Tabs",
  intro: "Parts of one page, one at a time.",
  sections: [
    { id: "basic", title: "Basic tabs", file: "tabs/basic", demo: basic, text: "The signal holds the chosen tab. The Tab key goes to the chosen tab and on to what it shows; the arrow keys, Home and End choose another." },
    { id: "signal", title: "From outside", file: "tabs/signal", demo: signal, text: "Set the signal to go to another tab. All of them stay on the page, so what was typed is still there. If the focus was in the tab that goes away, it moves to the new one." },
  ],
  props: {
    label: { type: "string", required: true, text: "What the tabs are about, for screen readers." },
    value: { type: "WritableSignal<T>", required: true, text: "The value of the chosen tab." },
    tabs: { type: "readonly Tab<T>[]", required: true, text: "The tabs, in order: a value, a label, and what draws the content." },
  } satisfies PropsOf<TabsProps<string>>,
};
