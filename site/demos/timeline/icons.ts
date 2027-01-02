import { div, p, svg, svgPath } from "@fia/core";
import { Link, Timeline, TimelineItem } from "@fia/ui";

const Icon = (d: string) => () => {
  svg({ ariaHidden: true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });
};

export default function Icons() {
  return div({ class: "stack" }, () => {
    Timeline({ label: "Changes to the page" }, () => {
      TimelineItem({ label: "Ada wrote the first version", time: "Monday", icon: Icon("M4 20h4L19 9l-4-4L4 16z"), color: "primary" });
      TimelineItem({ label: "Grace asked for a change", time: "Tuesday", icon: Icon("M4 5h16v11H9l-5 4z"), color: "warning" }, () => {
        p("“The prices are last year's.”");
      });
      TimelineItem({ label: "Published", time: "Wednesday", icon: Icon("m5 12.5 4.5 4.5L19 7.5"), color: "success" }, () => {
        Link({ label: "See the page", href: "#/timeline" });
      });
    });
  });
}
