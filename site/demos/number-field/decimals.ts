import { $, Mut, div } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function Decimals() {
  return div({ class: "stack" }, () => {
    NumberField({ label: "Weight in kg", value: $(Mut<number | undefined>(1.5)), min: 0, step: 0.1 });
    NumberField({ label: "Temperature in °C", value: $(Mut<number | undefined>(-2)), step: 0.5 });
  });
}
