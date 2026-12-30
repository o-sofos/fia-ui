import { $, Mut, div, p } from "@fia/core";
import { Button, Dialog } from "@fia/ui";

export default function Confirm() {
  const open = $(Mut(false));
  return div(() => {
    Button({ label: "Delete the album…", variant: "outlined", color: "error", onclick: () => (open.value = true) });
    Dialog({
      title: "Delete the album?",
      open,
      actions: () => {
        Button({ label: "Keep it", variant: "text", color: "neutral", onclick: () => (open.value = false) });
        Button({ label: "Delete", color: "error", onclick: () => (open.value = false) });
      },
    }, () => {
      p("Its 24 photos are deleted too. You can't undo this.");
    });
  });
}
