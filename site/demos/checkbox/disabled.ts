import { $, Mut, div } from "@fia/core";
import { Checkbox } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    Checkbox({ label: "Required for the site to work", checked: $(Mut(true)), disabled: true });
    Checkbox({ label: "Not available in your country", checked: $(Mut(false)), disabled: true });
  });
}
