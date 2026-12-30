import { $, Mut, div } from "@fia/core";
import { Select } from "@fia/ui";

export default function Error() {
  const seat = $(Mut<"" | "window" | "aisle">(""));
  return div({ class: "stack" }, () => {
    Select({
      label: "Seat",
      value: seat,
      required: true,
      helper: "You can change it until the day before.",
      error: $(() => (seat.value === "" ? "Choose a seat to go on." : "")),
      options: [
        { value: "", label: "Choose…" },
        { value: "window", label: "Window" },
        { value: "aisle", label: "Aisle" },
      ],
    });
  });
}
