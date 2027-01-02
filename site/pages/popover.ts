import type { PopoverProps } from "@fia/ui";
import basic from "../demos/popover/basic";
import help from "../demos/popover/help";
import type { ComponentPage, PropsOf } from "./types";

export const POPOVER: ComponentPage = {
  slug: "popover",
  name: "Popover",
  intro: "A box next to its button.",
  sections: [
    { id: "basic", title: "Basic popover", file: "popover/basic", demo: basic, text: "The rest of the page still works while it is open. Tab goes from the button into the box; leaving it, Escape or a press outside closes it. What draws the box gets a function that closes it too." },
    { id: "help", title: "An explanation", file: "popover/help", demo: help, text: "With an icon, the label is the button's name for screen readers. Unlike a Tooltip, a Popover works with a finger and can have links in it." },
  ],
  props: {
    label: { type: "string", required: true, text: "What the button says, or its name for screen readers when it has an icon." },
    icon: { type: "() => void", text: "Draws an icon in place of the label. Give it `ariaHidden: true`." },
    variant: { type: '"contained" | "outlined" | "text"', initial: '"outlined"', text: "How much the button stands out. With an icon it is `text`." },
    color: { type: "Color", initial: '"neutral"', text: "The button's color." },
    size: { type: '"small" | "medium" | "large"', initial: '"medium"', text: "The button's size." },
    side: { type: '"top" | "bottom" | "left" | "right"', initial: '"bottom"', text: "Where the box goes when there is room." },
  } satisfies PropsOf<PopoverProps>,
};
