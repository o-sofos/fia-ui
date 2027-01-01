import { $, Mut, div } from "@fia/core";
import { Button, Snackbar } from "@fia/ui";

export default function Basic() {
  const sent = $(Mut(false));
  return div({ class: "row" }, () => {
    Button({ label: "Send", onclick: () => (sent.value = true) });
    Snackbar({ text: "Your message is sent.", open: sent });
  });
}
