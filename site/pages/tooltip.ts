import type { TooltipProps } from "@fia/ui";
import basic from "../demos/tooltip/basic";
import icon from "../demos/tooltip/icon";
import sides from "../demos/tooltip/sides";
import type { ComponentPage, PropsOf } from "./types";

export const TOOLTIP: ComponentPage = {
  slug: "tooltip",
  name: "Tooltip",
  intro: "A few words about a control, next to it.",
  sections: [
    { id: "basic", title: "Basic tooltip", file: "tooltip/basic", demo: basic, text: "It shows while a pointer is on the button or the button has the focus, and Escape takes it away. Return the control from the function: only something a keyboard gets to can have a tooltip. Put nothing in it that people can't do without." },
    { id: "sides", title: "Which side", file: "tooltip/sides", demo: sides, text: "`side` says where it goes. Without room there, it goes to the opposite side, and one that fits on neither the left nor the right goes above or below." },
    { id: "icon", title: "The name of an icon", file: "tooltip/icon", demo: icon, text: "The button still needs its own `ariaLabel`. When the tooltip says the same, screen readers say it once." },
  ],
  props: {
    text: { type: "string", required: true, text: "A few words more about the control." },
    side: { type: "\"top\" | \"bottom\" | \"left\" | \"right\"", initial: "\"top\"", text: "Where it goes when there is room: otherwise it is on another side." },
  } satisfies PropsOf<TooltipProps>,
};
