import { div, p, svg, svgCircle } from "@fia/core";
import { Menu } from "@fia/ui";

const Dots = () =>
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor" }, () => {
    for (const cy of [5, 12, 19]) svgCircle({ cx: 12, cy, r: 2 });
  });

export default function WithIcon() {
  return div({ class: "row" }, () => {
    p("Summer in Lisbon");
    Menu({
      label: "More about Summer in Lisbon",
      icon: Dots,
      items: [
        { label: "Share", onclick: () => console.log("share") },
        { label: "Download", onclick: () => console.log("download") },
      ],
    });
  });
}
