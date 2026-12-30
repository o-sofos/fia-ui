import { $, Mut, div } from "@fia/core";
import { RadioGroup } from "@fia/ui";

export default function Disabled() {
  const delivery = $(Mut<"post" | "pickup" | "today">("post"));
  return div({ class: "stack" }, () => {
    RadioGroup({
      label: "Delivery",
      value: delivery,
      options: [
        { value: "post", label: "By post" },
        { value: "pickup", label: "Pick it up" },
        { value: "today", label: "Today (sold out)", disabled: true },
      ],
    });
  });
}
