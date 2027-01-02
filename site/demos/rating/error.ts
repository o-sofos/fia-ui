import { $, Mut, form, p } from "@fia/core";
import { Button, Rating } from "@fia/ui";

export default function WithError() {
  const stars = $(Mut(0));
  const sent = $(Mut(false));
  const error = $(() => (sent.value && stars.value === 0 ? "Choose 1 to 5 stars." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    Rating({ label: "How was the food?", value: stars, required: true, error });
    Button({ label: "Send", type: "submit" });
    p({ role: "status", textContent: $(() => (sent.value && stars.value > 0 ? "Thank you." : "")) });
  });
}
