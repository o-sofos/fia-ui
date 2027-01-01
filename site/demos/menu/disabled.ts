import { $, Mut, div } from "@fia/core";
import { Checkbox, Menu } from "@fia/ui";

export default function Disabled() {
  const copied = $(Mut(false));
  return div({ class: "row" }, () => {
    Checkbox({ label: "Something is copied", checked: copied });
    Menu({
      label: "Edit",
      items: [
        { label: "Copy", onclick: () => (copied.value = true) },
        { label: "Paste", disabled: $(() => !copied.value), onclick: () => console.log("paste") },
      ],
    });
  });
}
