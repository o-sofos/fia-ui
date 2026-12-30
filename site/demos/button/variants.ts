import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Variants() {
  return div({ class: "row" }, () => {
    Button({ label: "Publish", onclick: () => console.log("publish") });
    Button({ label: "Save draft", variant: "outlined", onclick: () => console.log("save draft") });
    Button({ label: "Discard", variant: "text", onclick: () => console.log("discard") });
  });
}
