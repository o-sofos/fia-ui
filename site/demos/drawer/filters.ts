import { $, Mut, div, p } from "@fia/core";
import { Button, Checkbox, Drawer, Slider } from "@fia/ui";

export default function Filters() {
  const open = $(Mut(false));
  const stock = $(Mut(true));
  const price = $(Mut(40));
  return div({ class: "row" }, () => {
    Button({ label: "Filters", variant: "outlined", color: "neutral", onclick: () => (open.value = true) });
    p($(() => `Up to €${price.value}${stock.value ? ", in stock" : ""}`));
    Drawer({ title: "Filters", side: "right", open }, () => {
      div({ class: "stack" }, () => {
        Checkbox({ label: "In stock", checked: stock });
        Slider({ label: "Highest price", value: price });
        Button({ label: "Show lamps", onclick: () => (open.value = false) });
      });
    });
  });
}
