import { $, div } from "@fia/core";
import { CheckboxGroup } from "@fia/ui";

type Day = "fri" | "sat" | "sun";

export default function Row() {
  const visit = $({ days: ["sat", "sun"] as Day[] }, "days");
  return div({ class: "stack" }, () => {
    CheckboxGroup({
      label: "Days",
      value: () => visit.days,
      onchange: (days) => (visit.days = days),
      row: true,
      options: [
        { value: "fri", label: "Friday" },
        { value: "sat", label: "Saturday" },
        { value: "sun", label: "Sunday" },
      ],
    });
  });
}
