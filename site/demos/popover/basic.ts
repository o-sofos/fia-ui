import { $, Mut, div, p } from "@fia/core";
import { Button, Checkbox, Popover } from "@fia/ui";

export default function Basic() {
  const open = $(Mut(true));
  const garden = $(Mut(false));
  const on = $(() => Number(open.value) + Number(garden.value));
  return div({ class: "row" }, () => {
    Popover({ label: "Filters" }, (close) => {
      Checkbox({ label: "Open now", checked: open });
      Checkbox({ label: "With a garden", checked: garden });
      Button({ label: "Done", size: "small", onclick: close });
    });
    p({ role: "status", textContent: $(() => `Filters on: ${on.value}`) });
  });
}
