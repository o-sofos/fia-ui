import { div } from "@fia/core";
import { Progress } from "@fia/ui";

export default function Unknown() {
  return div({ class: "stack" }, () => {
    Progress({ label: "Looking for flights" });
    Progress({ label: "Saving", shape: "circle" });
  });
}
