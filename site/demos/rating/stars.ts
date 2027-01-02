import { div, p, span } from "@fia/core";
import { Stars } from "@fia/ui";

export default function Average() {
  return div({ class: "stack" }, () => {
    p(() => {
      Stars({ value: 4.3 });
      span(" 4.3 from 212 guests");
    });
  });
}
