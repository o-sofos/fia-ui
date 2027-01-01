import { $, Mut, div, p } from "@fia/core";
import { Button, Snackbar } from "@fia/ui";

export default function WithAction() {
  const photos = $(Mut(3));
  const deleted = $(Mut(false));
  return div({ class: "row" }, () => {
    p($(() => `Photos: ${photos.value}`));
    Button({
      label: "Delete one",
      variant: "outlined",
      color: "error",
      disabled: $(() => photos.value === 0),
      onclick: () => {
        photos.value--;
        deleted.value = true;
      },
    });
    Snackbar({ text: "The photo is deleted.", open: deleted, action: { label: "Undo", onclick: () => photos.value++ } });
  });
}
