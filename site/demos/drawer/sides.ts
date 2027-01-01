import { $, Mut, div, p } from "@fia/core";
import { Button, Drawer } from "@fia/ui";

const SIDES = [
  { side: "left", label: "Left" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "right", label: "Right" },
] as const;

export default function Sides() {
  return div({ class: "row" }, () => {
    for (const { side, label } of SIDES) {
      const open = $(Mut(false));
      Button({ label, variant: "outlined", onclick: () => (open.value = true) });
      Drawer({ title: `From the ${side}`, side, open }, () => p("Escape or a click outside closes it."));
    }
  });
}
