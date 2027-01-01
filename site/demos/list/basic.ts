import { div } from "@fia/core";
import { Avatar, List, ListItem } from "@fia/ui";

const PEOPLE = [
  { name: "Ada Lovelace", does: "Mathematician" },
  { name: "Grace Hopper", does: "Wrote the first compiler" },
  { name: "Hedy Lamarr", does: "Actor and inventor" },
];

export default function Basic() {
  return div({ class: "stack" }, () => {
    List({ label: "People" }, () => {
      for (const { name, does } of PEOPLE) {
        ListItem({ label: name, text: does, start: () => Avatar({ name, decorative: true }) });
      }
    });
  });
}
