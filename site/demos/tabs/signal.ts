import { $, Mut, div, p } from "@fia/core";
import { Button, Tabs, TextField } from "@fia/ui";

export default function FromOutside() {
  const step = $(Mut<"address" | "payment">("address"));
  const street = $(Mut(""));
  return div({ class: "wide" }, () => {
    Tabs({
      label: "Checkout",
      value: step,
      tabs: [
        {
          value: "address",
          label: "Address",
          content: () => {
            div({ class: "stack" }, () => {
              TextField({ label: "Street and number", value: street, autocomplete: "street-address" });
              Button({ label: "On to payment", onclick: () => (step.value = "payment") });
            });
          },
        },
        { value: "payment", label: "Payment", content: () => void p($(() => `We send it to: ${street.value || "no address yet"}`)) },
      ],
    });
  });
}
