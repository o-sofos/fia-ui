import { div, p, span } from "@fia/core";
import { Link } from "@fia/ui";

export default function Basic() {
  return div({ class: "stack" }, () => {
    p(() => {
      span("You can cancel for free until two days before. See ");
      Link({ label: "how to cancel", href: "#/link" });
      span(".");
    });
  });
}
