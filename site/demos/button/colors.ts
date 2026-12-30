import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Colors() {
  return div({ class: "row" }, () => {
    Button({ label: "Save", onclick: () => console.log("save") });
    Button({ label: "Cancel", color: "neutral", onclick: () => console.log("cancel") });
    Button({ label: "Approve", color: "success", onclick: () => console.log("approve") });
    Button({ label: "Pause", color: "warning", onclick: () => console.log("pause") });
    Button({ label: "Delete", color: "error", onclick: () => console.log("delete") });
  });
}
