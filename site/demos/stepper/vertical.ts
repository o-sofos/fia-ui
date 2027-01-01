import { div } from "@fia/core";
import { Stepper } from "@fia/ui";

export default function Vertical() {
  return div({ class: "stack" }, () => {
    Stepper({
      label: "Your parcel",
      vertical: true,
      step: 3,
      steps: [
        { label: "Packed", text: "Monday, 09:12" },
        { label: "On its way", text: "Monday, 17:40" },
        { label: "In your town", text: "Today" },
        { label: "At your door" },
      ],
    });
  });
}
