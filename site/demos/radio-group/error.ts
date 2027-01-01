import { $, Mut, form, p } from "@fia/core";
import { Button, RadioGroup } from "@fia/ui";

export default function WithError() {
  const way = $(Mut<"" | "post" | "shop">(""));
  const sent = $(Mut(false));
  const error = $(() => (sent.value && way.value === "" ? "Choose how you get it." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    RadioGroup({
      label: "Delivery",
      value: way,
      required: true,
      helper: "Both are free.",
      error,
      options: [
        { value: "post", label: "By post" },
        { value: "shop", label: "In the shop" },
      ],
    });
    Button({ label: "Go on", type: "submit" });
    p($(() => (sent.value && way.value !== "" ? "Thank you." : "")), { role: "status" });
  });
}
