import { div } from "@fia/core";
import { Table } from "@fia/ui";

const CITIES = [
  { name: "Lisbon", country: "Portugal", people: 545_923 },
  { name: "Athens", country: "Greece", people: 643_452 },
  { name: "Oslo", country: "Norway", people: 709_037 },
  { name: "Bern", country: "Switzerland", people: 134_794 },
];

export default function Sorted() {
  return div({ class: "wide" }, () => {
    Table({
      caption: "Cities",
      rows: CITIES,
      columns: [
        { header: "City", cell: (city) => city.name, sort: (city) => city.name },
        { header: "Country", cell: (city) => city.country, sort: (city) => city.country },
        { header: "People", cell: (city) => city.people.toLocaleString("en"), sort: (city) => city.people, sorted: "descending", align: "end" },
      ],
    });
  });
}
