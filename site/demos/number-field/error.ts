import { $, Mut, div } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function WithError() {
  const nights = $(Mut<number | undefined>(12));
  const error = $(() => {
    if (nights.value === undefined) return "Enter how many nights you stay.";
    return nights.value < 1 || nights.value > 10 ? "You can stay for 1 to 10 nights." : "";
  });
  return div({ class: "stack" }, () => {
    NumberField({ label: "Nights", value: nights, min: 1, max: 10, error, required: true, helper: "10 at most." });
  });
}
