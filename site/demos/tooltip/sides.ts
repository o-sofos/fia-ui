import { div } from "@fia/core";
import { Button, Tooltip } from "@fia/ui";

export default function Sides() {
  return div({ class: "row" }, () => {
    Tooltip({ text: "On the left", side: "left" }, () => Button({ label: "Left", variant: "outlined", onclick: () => {} }));
    Tooltip({ text: "Above", side: "top" }, () => Button({ label: "Top", variant: "outlined", onclick: () => {} }));
    Tooltip({ text: "Below", side: "bottom" }, () => Button({ label: "Bottom", variant: "outlined", onclick: () => {} }));
    Tooltip({ text: "On the right", side: "right" }, () => Button({ label: "Right", variant: "outlined", onclick: () => {} }));
  });
}
