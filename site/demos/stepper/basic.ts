import { $, Mut, div } from "@fia/core";
import { Button, Stepper } from "@fia/ui";

const STEPS = [{ label: "Delivery" }, { label: "Payment" }, { label: "Check", text: "Before you pay" }];

export default function Basic() {
  const step = $(Mut(2));
  return div({ class: "wide spaced" }, () => {
    Stepper({ label: "Your order", step, steps: STEPS });
    div({ class: "row" }, () => {
      Button({ label: "Back", variant: "outlined", onclick: () => (step.value = Math.max(1, step.value - 1)) });
      Button({ label: "Next", onclick: () => (step.value = Math.min(STEPS.length + 1, step.value + 1)) });
    });
  });
}
