import { div } from "@fia/core";
import { Button, Tooltip } from "@fia/ui";

export default function Basic() {
  return div({ class: "row" }, () => {
    Tooltip({ text: "Everyone with the link can see it" }, () => Button({ label: "Share", onclick: () => console.log("share") }));
  });
}
