import { div } from "@fia/core";
import { Link } from "@fia/ui";

export default function NewTab() {
  return div({ class: "row" }, () => {
    Link({ label: "Fia's documentation", href: "https://o-sofos.github.io/fia/", newTab: true });
  });
}
