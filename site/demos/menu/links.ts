import { div } from "@fia/core";
import { Menu } from "@fia/ui";

export default function Links() {
  return div({ class: "row" }, () => {
    Menu({
      label: "More components",
      variant: "contained",
      color: "primary",
      items: [
        { label: "Dialog", href: "#/dialog" },
        { label: "Accordion", href: "#/accordion" },
        { label: "Tabs", href: "#/tabs" },
      ],
    });
  });
}
