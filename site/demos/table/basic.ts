import { div } from "@fia/core";
import { Table } from "@fia/ui";

const TRAINS = [
  { to: "Porto", leaves: "09:30", platform: 4 },
  { to: "Faro", leaves: "10:02", platform: 1 },
  { to: "Évora", leaves: "10:15", platform: 7 },
];

export default function Basic() {
  return div({ class: "wide" }, () => {
    Table({
      caption: "Next trains",
      rows: TRAINS,
      columns: [
        { header: "To", cell: (train) => train.to },
        { header: "Leaves", cell: (train) => train.leaves },
        { header: "Platform", cell: (train) => train.platform, align: "end" },
      ],
    });
  });
}
