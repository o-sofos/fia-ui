import { div, svg, svgPath } from "@fia/core";
import { BottomNavigation } from "@fia/ui";

const Icon = (d: string) => () => {
  svg({ ariaHidden: true, width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });
};

export default function Basic() {
  return div({ class: "foot-bar" }, () => {
    BottomNavigation({
      label: "Example",
      links: [
        { label: "Home", href: "#/bottom-navigation", icon: Icon("M4 11l8-7 8 7v9h-5v-6H9v6H4z"), current: true },
        { label: "Search", href: "#/bottom-navigation", icon: Icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4") },
        { label: "Saved", href: "#/bottom-navigation", icon: Icon("M6 4h12v16l-6-4-6 4z") },
        { label: "Account", href: "#/bottom-navigation", icon: Icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c1-4 4-5 8-5s7 1 8 5") },
      ],
    });
  });
}
