import { div } from "@fia/core";
import { AppBar } from "@fia/ui";

export default function Basic() {
  return div({ class: "full-bar" }, () => {
    AppBar({
      title: "Lamps & co",
      href: "#/app-bar",
      linksLabel: "Lamps & co",
      links: [
        { label: "Shop", href: "#/app-bar", current: true },
        { label: "Repairs", href: "#/app-bar" },
        { label: "About us", href: "#/app-bar" },
      ],
    });
  });
}
