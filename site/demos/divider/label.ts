import { div } from "@fia/core";
import { Button, Divider } from "@fia/ui";

export default function WithLabel() {
  return div({ class: "stack" }, () => {
    Button({ label: "Sign in with a passkey", fullWidth: true, onclick: () => {} });
    Divider({ label: "or" });
    Button({ label: "Send me a link", variant: "outlined", fullWidth: true, onclick: () => {} });
  });
}
