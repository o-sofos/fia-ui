import { $, div } from "@fia/core";
import { Button, Table } from "@fia/ui";

interface Guest {
  readonly name: string;
  readonly seats: number;
}

export default function FromSignal() {
  const guests = $({ list: [{ name: "Ada", seats: 2 }, { name: "Grace", seats: 1 }] as readonly Guest[] }, "list");
  return div({ class: "wide" }, () => {
    Table({
      caption: "Guests",
      rows: () => guests.list,
      empty: "Nobody is coming yet",
      columns: [
        { header: "Name", cell: (guest) => guest.name },
        { header: "Seats", cell: (guest) => guest.seats, align: "end" },
        {
          header: "Change",
          align: "end",
          cell: (guest) => Button({ label: `Remove ${guest.name}`, size: "small", variant: "text", color: "error", onclick: () => {
            guests.list = guests.list.filter((other) => other !== guest);
          } }),
        },
      ],
    });
  });
}
