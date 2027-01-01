import { $, Mut, div } from "@fia/core";
import { Stepper } from "@fia/ui";

export default function GoBack() {
  const step = $(Mut(3));
  return div({ class: "wide" }, () => {
    Stepper({
      label: "New account",
      step,
      steps: [{ label: "Email" }, { label: "Password" }, { label: "Photo", text: "Optional" }],
      onback: (to) => (step.value = to),
    });
  });
}
