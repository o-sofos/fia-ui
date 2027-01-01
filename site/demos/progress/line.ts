import { $, Mut, div } from "@fia/core";
import { Button, Progress } from "@fia/ui";

export default function Line() {
  const sent = $(Mut(40));
  return div({ class: "stack" }, () => {
    Progress({ label: "Uploading your photos", value: sent });
    Button({ label: "Send some more", variant: "outlined", onclick: () => (sent.value = sent.value === 100 ? 0 : sent.value + 20) });
  });
}
