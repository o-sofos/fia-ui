import { div, span } from "@fia/core";
import { Divider } from "@fia/ui";

export default function Vertical() {
  return div({ class: "row" }, () => {
    span("3 nights");
    Divider({ vertical: true });
    span("2 guests");
    Divider({ vertical: true });
    span("Breakfast");
  });
}
