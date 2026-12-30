import { div, p } from "@fia/core";
import { Accordion } from "@fia/ui";

export default function Basic() {
  return div({ class: "wide" }, () => {
    Accordion({ title: "When does my order arrive?", open: true }, () => {
      p("Within three working days. You get a message when it is on its way.");
    });
    Accordion({ title: "Can I send it back?" }, () => {
      p("Yes, for 30 days, and it costs nothing.");
    });
    Accordion({ title: "How can I pay?" }, () => {
      p("By card, by transfer, or when it arrives.");
    });
  });
}
