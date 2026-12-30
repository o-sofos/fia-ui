import { div } from "@fia/core";
import { Alert } from "@fia/ui";

export default function WithTitle() {
  return div({ class: "stack wide" }, () => {
    Alert({ severity: "error", title: "The payment didn't go through", text: "Your bank declined the card. Try another one, or pay by transfer." });
  });
}
