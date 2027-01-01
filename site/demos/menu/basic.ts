import { $, Mut, div, p } from "@fia/core";
import { Menu } from "@fia/ui";

export default function Basic() {
  const done = $(Mut("Nothing yet"));
  return div({ class: "row" }, () => {
    Menu({
      label: "File",
      items: [
        { label: "Rename", onclick: () => (done.value = "Renamed") },
        { label: "Make a copy", onclick: () => (done.value = "Copied") },
        { label: "Delete", color: "error", onclick: () => (done.value = "Deleted") },
      ],
    });
    p(done, { role: "status" });
  });
}
