import { nav } from "@fia/core";
import { List, ListItem } from "@fia/ui";

export default function Links() {
  return nav({ class: "stack", ariaLabel: "Account" }, () => {
    List({}, () => {
      ListItem({ label: "Profile", href: "#/list", current: true });
      ListItem({ label: "Security", href: "#/list" });
      ListItem({ label: "Payments", href: "#/list", text: "Your card ends soon" });
    });
  });
}
