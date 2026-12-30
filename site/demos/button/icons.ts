import { div, svg, svgPath } from "@fia/core";
import { Button } from "@fia/ui";

const Icon = (d: string) =>
  svg({ ariaHidden: true, width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 }, () => {
    svgPath({ d });
  });

export default function Icons() {
  return div({ class: "row" }, () => {
    Button({
      label: "Delete",
      variant: "outlined",
      color: "error",
      startIcon: () => Icon("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"),
      onclick: () => console.log("delete"),
    });
    Button({
      label: "Send",
      endIcon: () => Icon("M4 12h16m-6-6 6 6-6 6"),
      onclick: () => console.log("send"),
    });
  });
}
