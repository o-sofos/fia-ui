import { button, div, svg, svgPath } from "@fia/core";
import { Tooltip } from "@fia/ui";

export default function IconButton() {
  return div({ class: "row" }, () => {
    Tooltip({ text: "Print", side: "bottom" }, () =>
      button({ type: "button", class: "icon-btn", ariaLabel: "Print", onclick: () => print() }, () => {
        svg({ ariaHidden: true, width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
          svgPath({ d: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7Z" });
        });
      }),
    );
  });
}
