import { $, Mut, div } from "@fia/core";
import { Slider } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    Slider({ label: "Brightness", value: $(Mut(70)), disabled: true, format: (n) => `${n}%` });
  });
}
