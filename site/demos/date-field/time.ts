import { $, Mut, div } from "@fia/core";
import { DateField } from "@fia/ui";

export default function Time() {
  return div({ class: "stack" }, () => {
    DateField({ label: "Wake me at", type: "time", value: $(Mut("07:30")) });
    DateField({ label: "The call starts", type: "datetime-local", value: $(Mut("2027-04-02T14:00")), helper: "Your own time." });
  });
}
