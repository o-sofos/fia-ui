import { $, Mut, div, p } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function Basic() {
  const guests = $(Mut<number | undefined>(2));
  return div({ class: "stack" }, () => {
    NumberField({ label: "Guests", value: guests, min: 1, max: 8 });
    p($(() => (guests.value === undefined ? "How many are you?" : `€${guests.value * 30} a night`)));
  });
}
