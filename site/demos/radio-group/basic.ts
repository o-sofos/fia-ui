import { $, Mut, div, p } from "@fia/core";
import { RadioGroup } from "@fia/ui";

type Plan = "free" | "team" | "company";

export default function Basic() {
  const plan = $(Mut<Plan>("team"));
  return div({ class: "stack" }, () => {
    RadioGroup({
      label: "Plan",
      value: plan,
      options: [
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
        { value: "company", label: "Company" },
      ],
    });
    p($(() => `You chose: ${plan.value}`), { role: "status" });
  });
}
