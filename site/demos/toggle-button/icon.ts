import { $, Mut, div, svg, svgPath } from "@fia/core";
import { ToggleButton, Tooltip } from "@fia/ui";

export default function WithIcon() {
  const saved = $(Mut(false));
  return div({ class: "row" }, () => {
    Tooltip({ text: "Find it again in your list" }, () =>
      ToggleButton({
        label: "Save this place",
        pressed: saved,
        icon: () => {
          svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
            svgPath({ d: "M6 4h12v17l-6-4-6 4z" });
          });
        },
      }),
    );
  });
}
