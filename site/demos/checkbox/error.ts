import { $, Mut, form, p } from "@fia/core";
import { Button, Checkbox } from "@fia/ui";

export default function WithError() {
  const agreed = $(Mut(false));
  const sent = $(Mut(false));
  const error = $(() => (sent.value && !agreed.value ? "Agree to the terms to go on." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    Checkbox({ label: "I agree to the terms", checked: agreed, required: true, helper: "You can read them first.", error });
    Button({ label: "Go on", type: "submit" });
    p($(() => (sent.value && agreed.value ? "Thank you." : "")), { role: "status" });
  });
}
