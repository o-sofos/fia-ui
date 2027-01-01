import { div, p } from "@fia/core";
import { Divider } from "@fia/ui";

export default function Basic() {
  return div({ class: "stack" }, () => {
    p("We open at nine, also on Sundays.");
    Divider();
    p("The kitchen closes an hour before we do.");
  });
}
