import { div } from "@fia/core";
import { Progress } from "@fia/ui";

export default function Circle() {
  return div({ class: "row" }, () => {
    Progress({ label: "Lessons", shape: "circle", value: 9, max: 12, format: (done, all) => `${done} of ${all}` });
  });
}
