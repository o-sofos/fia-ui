import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Sizes() {
  return div({ class: "row" }, () => {
    Button({ label: "Small", size: "small", onclick: () => console.log("small") });
    Button({ label: "Medium", onclick: () => console.log("medium") });
    Button({ label: "Large", size: "large", onclick: () => console.log("large") });
  });
}
