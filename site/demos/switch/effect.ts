import { $, Mut, div, p } from "@fia/core";
import { Switch } from "@fia/ui";

export default function Effect() {
  const visible = $(Mut(false));
  return div({ class: "stack" }, () => {
    Switch({ label: "Public profile", checked: visible });
    p($(() => (visible.value ? "Anyone can see your profile." : "Only you can see your profile.")), { role: "status" });
  });
}
