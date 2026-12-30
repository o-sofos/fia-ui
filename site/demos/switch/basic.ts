import { $, Mut, div } from "@fia/core";
import { Switch } from "@fia/ui";

export default function Basic() {
  const sound = $(Mut(true));
  const vibration = $(Mut(false));
  return div({ class: "stack" }, () => {
    Switch({ label: "Sound", checked: sound });
    Switch({ label: "Vibration", checked: vibration });
  });
}
