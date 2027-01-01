import { div } from "@fia/core";
import { Breadcrumbs } from "@fia/ui";

export default function Basic() {
  return div({ class: "row" }, () => {
    Breadcrumbs({
      pages: [
        { label: "Components", href: "#/" },
        { label: "Navigation", href: "#/#navigation" },
      ],
      current: "Breadcrumbs",
    });
  });
}
