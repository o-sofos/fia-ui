import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Disabled() {
  return div({ class: "row" }, () => {
    Button({ label: "Publish", disabled: true });
    Button({ label: "Save draft", variant: "outlined", disabled: true });
    Button({ label: "Discard", variant: "text", disabled: true });
  });
}
