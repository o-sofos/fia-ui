import { $, Mut, div, svg, svgPath } from "@fia/core";
import { ToggleGroup } from "@fia/ui";

const lines = (d: string) => () => {
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" }, () => {
    svgPath({ d });
  });
};

export default function GroupWithIcons() {
  const align = $(Mut<"left" | "center" | "right">("left"));
  return div({ class: "row" }, () => {
    ToggleGroup({
      label: "Align the text",
      labelHidden: true,
      value: align,
      options: [
        { value: "left", label: "Left", icon: lines("M4 6h16M4 12h10M4 18h13") },
        { value: "center", label: "Center", icon: lines("M4 6h16M7 12h10M5.5 18h13") },
        { value: "right", label: "Right", icon: lines("M4 6h16M10 12h10M7 18h13") },
      ],
    });
  });
}
