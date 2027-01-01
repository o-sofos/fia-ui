import { div } from "@fia/core";
import { Avatar, Badge } from "@fia/ui";

export default function Most() {
  return div({ class: "row" }, () => {
    Badge({ count: 250, label: (n) => `${n} points`, color: "primary" }, () => Avatar({ name: "Ada Lovelace" }));
    Badge({ count: 1, label: () => "online", color: "success", dot: true }, () => Avatar({ name: "Grace Hopper" }));
  });
}
