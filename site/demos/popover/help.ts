import { div, p, svg, svgPath } from "@fia/core";
import { Link, Popover } from "@fia/ui";

const Question = () => {
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" }, () => {
    svgPath({ d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.8v.1" });
  });
};

export default function Help() {
  return div({ class: "row" }, () => {
    p("City tax: €3");
    Popover({ label: "About the city tax", icon: Question, side: "right" }, () => {
      p("The city asks it of every guest, for each night. Children pay nothing.");
      Link({ label: "The city's own page", href: "#/popover" });
    });
  });
}
