import { $, Each, Show, div, li, p, ul } from "@fia/core";
import { Chip } from "@fia/ui";

export default function Removable() {
  const filters = $({ on: ["Vegan", "Open now", "Near me"] }, "on");
  return div({ class: "row" }, () => {
    ul({ class: "row", ariaLabel: "Filters" }, () => {
      Each(() => filters.on, (name) => {
        li(() => {
          Chip({ label: name, color: "primary", onremove: () => (filters.on = filters.on.filter((other) => other !== name)) });
        });
      });
    });
    div({ role: "status" }, () => {
      Show(() => filters.on.length === 0, () => p("No filters: every restaurant shows."));
    });
  });
}
