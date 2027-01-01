import { $, Mut, div } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    NumberField({ label: "Seats", value: $(Mut<number | undefined>(4)), disabled: true, helper: "Your plan has 4. Change the plan to get more." });
  });
}
