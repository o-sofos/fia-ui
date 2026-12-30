import { div, p } from "@fia/core";
import { Accordion } from "@fia/ui";

export default function OneAtATime() {
  return div({ class: "wide" }, () => {
    Accordion({ title: "Monday", group: "days", open: true }, () => {
      p("Arrive, and walk along the river.");
    });
    Accordion({ title: "Tuesday", group: "days" }, () => {
      p("The castle early, the museum after lunch.");
    });
    Accordion({ title: "Wednesday", group: "days" }, () => {
      p("The train to the coast.");
    });
  });
}
