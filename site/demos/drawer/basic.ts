import { $, Mut, a, div, li, nav, ul } from "@fia/core";
import { Button, Drawer } from "@fia/ui";

const PAGES = [
  { href: "#/accordion", name: "Accordion" },
  { href: "#/table", name: "Table" },
  { href: "#/tabs", name: "Tabs" },
];

export default function Basic() {
  const open = $(Mut(false));
  return div({ class: "row" }, () => {
    Button({ label: "Open the menu", onclick: () => (open.value = true) });
    Drawer({ title: "Pages", open }, () => {
      nav({ ariaLabel: "Pages" }, () => {
        ul({ class: "drawer-links" }, () => {
          for (const page of PAGES) {
            li(() => {
              a(page.href, page.name, { onclick: () => (open.value = false) });
            });
          }
        });
      });
    });
  });
}
