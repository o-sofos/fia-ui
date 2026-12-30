import { $, Mut, div, p } from "@fia/core";
import { Button } from "@fia/ui";

export default function Loading() {
  const saving = $(Mut(false));
  const save = () => {
    saving.value = true;
    setTimeout(() => (saving.value = false), 2000);
  };
  return div({ class: "row" }, () => {
    Button({ label: "Save", loading: saving, onclick: save });
    p($(() => (saving.value ? "Saving…" : "")), { role: "status" });
  });
}
