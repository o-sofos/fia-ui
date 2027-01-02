import { $, Mut, div, p } from "@fia/core";
import { DateField } from "@fia/ui";

const DAY = 24 * 60 * 60 * 1000;

export default function Basic() {
  const arrival = $(Mut("2027-04-02"));
  const leaving = $(Mut("2027-04-05"));
  const nights = $(() => (Date.parse(leaving.value) - Date.parse(arrival.value)) / DAY);
  return div({ class: "stack" }, () => {
    DateField({ label: "Arrival", value: arrival });
    DateField({ label: "Leaving", value: leaving, min: arrival });
    p({ role: "status", textContent: $(() => (nights.value > 0 ? `Nights: ${nights.value}` : "")) });
  });
}
