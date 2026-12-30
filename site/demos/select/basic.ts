import { $, Mut, div } from "@fia/core";
import { Select } from "@fia/ui";

export default function Basic() {
  const month = $(Mut<"june" | "july" | "august">("july"));
  return div({ class: "stack" }, () => {
    Select({
      label: "Month",
      value: month,
      options: [
        { value: "june", label: "June" },
        { value: "july", label: "July" },
        { value: "august", label: "August" },
      ],
    });
  });
}
