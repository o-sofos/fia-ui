import { $, Mut, div, p } from "@fia/core";
import { ToggleGroup } from "@fia/ui";

export default function Group() {
  const range = $(Mut<"day" | "week" | "month">("week"));
  return div({ class: "stack" }, () => {
    ToggleGroup({
      label: "Show",
      value: range,
      options: [
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ],
    });
    p($(() => `Your hours by ${range.value}.`));
  });
}
