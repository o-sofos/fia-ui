import { $, Mut, div } from "@fia/core";
import { Badge, Button } from "@fia/ui";

export default function Basic() {
  const unread = $(Mut(3));
  return div({ class: "row" }, () => {
    Badge({ count: unread, label: (n) => (n === 1 ? "1 unread message" : `${n} unread messages`) }, () =>
      Button({ label: "Inbox", variant: "outlined", onclick: () => (unread.value = 0) }),
    );
    Button({ label: "Get a message", variant: "text", onclick: () => unread.value++ });
  });
}
