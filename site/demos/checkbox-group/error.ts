import { $, Mut, form, p } from "@fia/core";
import { Button, CheckboxGroup } from "@fia/ui";

type Way = "email" | "phone" | "post";

export default function WithError() {
  const contact = $({ ways: [] as Way[] }, "ways");
  const sent = $(Mut(false));
  const error = $(() => (sent.value && contact.ways.length === 0 ? "Choose at least one way to reach you." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    CheckboxGroup({
      label: "How can we reach you?",
      helper: "Choose at least one.",
      error,
      value: () => contact.ways,
      onchange: (ways) => (contact.ways = ways),
      options: [
        { value: "email", label: "By email" },
        { value: "phone", label: "By phone" },
        { value: "post", label: "By post" },
      ],
    });
    Button({ label: "Go on", type: "submit" });
    p({ role: "status", textContent: $(() => (sent.value && contact.ways.length > 0 ? "Thank you." : "")) });
  });
}
