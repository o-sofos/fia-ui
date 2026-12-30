import { $, Mut, div } from "@fia/core";
import { Alert, Button } from "@fia/ui";

export default function Close() {
  const saved = $(Mut(false));
  return div({ class: "stack wide" }, () => {
    Button({ label: "Save", onclick: () => (saved.value = true) });
    Alert({ severity: "success", text: "Your changes are saved.", open: saved, closeLabel: "Close the message" });
  });
}
