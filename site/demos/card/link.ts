import { div, svg, svgPath, svgRect, p } from "@fia/core";
import { Card } from "@fia/ui";

const Picture = (sky: string, hills: string) =>
  svg({ ariaHidden: true, viewBox: "0 0 320 140" }, () => {
    svgRect({ width: 320, height: 140, fill: sky });
    svgPath({ d: "M0 140 90 50l60 60 60-80 110 110Z", fill: hills });
  });

export default function WithLink() {
  return div({ class: "tiles" }, () => {
    Card({ title: "Mountains", href: "#/card", level: 3, media: () => Picture("#c7d2fe", "#4f46e5") }, () => {
      p("Four days of walking.");
    });
    Card({ title: "Red hills", href: "#/card", level: 3, media: () => Picture("#fde68a", "#b45309") }, () => {
      p("Two days by bike.");
    });
  });
}
