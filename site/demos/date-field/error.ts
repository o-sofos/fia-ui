import { $, Mut, div } from "@fia/core";
import { DateField } from "@fia/ui";

const FIRST = "2027-04-01";

export default function WithError() {
  const day = $(Mut("2027-03-12"));
  const error = $(() => {
    if (day.value === "") return "Enter the whole date.";
    return day.value < FIRST ? "We open on 1 April. Choose a later day." : "";
  });
  return div({ class: "stack" }, () => {
    DateField({ label: "Day of your visit", value: day, min: FIRST, required: true, error });
  });
}
