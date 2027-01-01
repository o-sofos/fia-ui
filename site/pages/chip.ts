import type { ChipProps } from "@fia/ui";
import colors from "../demos/chip/colors";
import remove from "../demos/chip/remove";
import type { ComponentPage, PropsOf } from "./types";

export const CHIP: ComponentPage = {
  slug: "chip",
  name: "Chip",
  intro: "A word or two about something.",
  sections: [
    { id: "colors", title: "Colors", file: "chip/colors", demo: colors, text: "For a tag or a status. Say what the color says in words too: a color does not reach everyone." },
    { id: "remove", title: "Removing one", file: "chip/remove", demo: remove, text: "With `onremove` it has a button. Put several in a list; when one is removed, the focus goes to the next." },
  ],
  props: {
    label: { type: "string", required: true, text: "What it says." },
    color: { type: "Color", initial: "\"neutral\"", text: "Its color." },
    icon: { type: "() => void", text: "Draws an icon before the label." },
    onremove: { type: "() => void", text: "Takes it away. With it, the chip has a button." },
    removeLabel: { type: "string", text: "What that button is called. Without it, \"Remove\" and the label." },
  } satisfies PropsOf<ChipProps>,
};
