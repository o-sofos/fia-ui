import { div, svg, svgPath } from "@fia/core";
import { AppBar, Button, Menu } from "@fia/ui";

export default function WithActions() {
  return div({ class: "full-bar narrow-bar" }, () => {
    AppBar({
      title: "Notes",
      href: "#/app-bar",
      linksLabel: "Notes",
      logo: () => {
        svg({ ariaHidden: true, width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
          svgPath({ d: "M5 3h10l4 4v14H5zM9 12h6M9 16h6" });
        });
      },
      links: [
        { label: "All notes", href: "#/app-bar", current: true },
        { label: "Shared", href: "#/app-bar" },
      ],
      actions: () => {
        Button({ label: "New", size: "small", onclick: () => {} });
        Menu({ label: "Ada", size: "small", variant: "text", items: [{ label: "Settings", href: "#/app-bar" }, { label: "Sign out", onclick: () => {} }] });
      },
    });
  });
}
