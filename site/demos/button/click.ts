import { $, Mut, div, p } from "@fia/core";
import { Button } from "@fia/ui";

export default function Click() {
  const count = $(Mut(0));
  return div({ class: "row" }, () => {
    Button({ label: "Add one", onclick: () => count.value++ });
    p($(() => `Pressed ${count.value} times`), { role: "status" });
  });
}
