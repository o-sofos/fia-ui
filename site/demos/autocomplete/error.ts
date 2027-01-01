import { $, Mut, div, form } from "@fia/core";
import { Autocomplete, Button } from "@fia/ui";

const AIRPORTS = [
  { value: "ATH", label: "Athens (ATH)" },
  { value: "LIS", label: "Lisbon (LIS)" },
  { value: "OSL", label: "Oslo (OSL)" },
] as const;
type Airport = (typeof AIRPORTS)[number]["value"];

export default function WithError() {
  const from = $(Mut<Airport | undefined>(undefined));
  const sent = $(Mut(false));
  return div({ class: "stack" }, () => {
    form({
      class: "stack",
      noValidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        sent.value = true;
      },
    }, () => {
      Autocomplete({
        label: "Flying from",
        name: "from",
        value: from,
        options: AIRPORTS,
        empty: "We don't fly from there",
        required: true,
        helper: "A city or the airport's code.",
        error: $(() => (sent.value && from.value === undefined ? "Choose an airport from the list" : "")),
      });
      Button({ label: "Find flights", type: "submit" });
    });
  });
}
