import { div } from "@fia/core";
import { Link } from "@fia/ui";

export default function LikeAButton() {
  return div({ class: "row" }, () => {
    Link({ label: "Plan a trip", href: "#/link", variant: "contained" });
    Link({ label: "See all trips", href: "#/link", variant: "outlined" });
    Link({ label: "Prices", href: "#/link", variant: "text", color: "neutral" });
  });
}
