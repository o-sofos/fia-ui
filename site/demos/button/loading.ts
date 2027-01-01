import { $, Mut, div, p } from "@fia/core";
import { Button } from "@fia/ui";

export default function Loading() {
  const saving = $(Mut(false));
  const said = $(Mut(""));
  const save = () => {
    said.value = "";
    saving.value = true;
    setTimeout(() => {
      saving.value = false;
      said.value = "Saved";
    }, 2000);
  };
  return div({ class: "row" }, () => {
    Button({ label: "Save", loading: saving, loadingLabel: "Saving", onclick: save });
    p(said, { role: "status" });
  });
}
