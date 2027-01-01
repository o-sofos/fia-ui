import { div, p } from "@fia/core";
import { Avatar } from "@fia/ui";

export default function Beside() {
  return div({ class: "row" }, () => {
    Avatar({ name: "Margaret Hamilton", decorative: true });
    p("Margaret Hamilton");
  });
}
