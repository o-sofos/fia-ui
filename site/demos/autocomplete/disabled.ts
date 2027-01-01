import { $, Mut, div } from "@fia/core";
import { Autocomplete } from "@fia/ui";

export default function Disabled() {
  const seat = $(Mut<"12a" | "12b" | "12c" | undefined>("12c"));
  const meal = $(Mut<"pasta" | undefined>("pasta"));
  return div({ class: "stack" }, () => {
    Autocomplete({
      label: "Seat",
      value: seat,
      options: [
        { value: "12a", label: "12A, window", disabled: true },
        { value: "12b", label: "12B, middle" },
        { value: "12c", label: "12C, aisle" },
      ],
    });
    Autocomplete({ label: "Meal", value: meal, options: [{ value: "pasta", label: "Pasta" }], disabled: true, helper: "It can't be changed on the day of the flight." });
  });
}
