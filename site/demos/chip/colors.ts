import { div } from "@fia/core";
import { Chip } from "@fia/ui";

export default function Colors() {
  return div({ class: "row" }, () => {
    Chip({ label: "Draft" });
    Chip({ label: "New", color: "primary" });
    Chip({ label: "Paid", color: "success" });
    Chip({ label: "Due soon", color: "warning" });
    Chip({ label: "Overdue", color: "error" });
  });
}
