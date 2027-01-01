import { $, Mut, div } from "@fia/core";
import { Pagination, Table } from "@fia/ui";

const MOONS = ["Io", "Europa", "Ganymede", "Callisto", "Titan", "Rhea", "Triton"].map((name) => ({ name, planet: name === "Triton" ? "Neptune" : ["Titan", "Rhea"].includes(name) ? "Saturn" : "Jupiter" }));
const SIZE = 3;

export default function WithTable() {
  const page = $(Mut(1));
  return div({ class: "stack middle" }, () => {
    Table({
      caption: "Moons",
      rows: () => MOONS.slice((page.value - 1) * SIZE, page.value * SIZE),
      columns: [
        { header: "Moon", cell: (moon) => moon.name },
        { header: "Planet", cell: (moon) => moon.planet },
      ],
    });
    Pagination({ page, pages: Math.ceil(MOONS.length / SIZE), label: "Pages of moons" });
  });
}
