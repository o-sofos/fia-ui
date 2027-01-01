import { describe, expect, test } from "bun:test";
import { $, Mut, main } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Button, Table, type TableProps } from "./mod";

interface City {
  readonly name: string;
  readonly people?: number;
}
const CITIES: readonly City[] = [{ name: "Oslo", people: 709_037 }, { name: "Atlantis" }, { name: "Bern", people: 134_794 }, { name: "Athens", people: 643_452 }];
const show = (ui: () => unknown) => render(() => main(() => void ui()));
const names = (view: ReturnType<typeof render>): (string | null)[] => view.all("tbody th").map((el) => el.textContent);
const columns: TableProps<City>["columns"] = [
  { header: "City", cell: (c) => c.name, sort: (c) => c.name },
  { header: "People", cell: (c) => c.people ?? "Unknown", sort: (c) => c.people, align: "end" },
];

describe("Table", () => {
  test("has a name, and headers for its columns and rows", () => {
    const view = show(() => Table({ caption: "Cities", rows: CITIES, columns }));
    expect(view.get("caption").textContent).toBe("Cities");
    expect(view.all("thead th").map((el) => el.getAttribute("scope"))).toEqual(["col", "col"]);
    expect(names(view)).toEqual(["Oslo", "Atlantis", "Bern", "Athens"]);
    expect(view.all("td").map((el) => el.textContent)).toEqual(["709037", "Unknown", "134794", "643452"]);
    expectAccessible(view);
    view.dispose();
  });

  test("sorts up, then down; what has no value stays last", () => {
    expectNoLeaks(() => {
      const view = show(() => Table({ caption: "Cities", rows: CITIES, columns }));
      const [city, people] = view.all("thead button");
      const says = (): (string | null)[] => view.all("thead th").map((el) => el.getAttribute("aria-sort"));
      expect(says()).toEqual(["none", "none"]);
      fire.click(people!);
      expect([names(view), says()]).toEqual([["Bern", "Athens", "Oslo", "Atlantis"], ["none", "ascending"]]);
      fire.click(people!);
      expect([names(view), says()]).toEqual([["Oslo", "Athens", "Bern", "Atlantis"], ["none", "descending"]]);
      fire.click(city!);
      expect([names(view), says()]).toEqual([["Athens", "Atlantis", "Bern", "Oslo"], ["ascending", "none"]]);
      expectAccessible(view);
      view.dispose();
    });
  });

  test("can start sorted, and never changes the rows it was given", () => {
    const view = show(() => Table({ caption: "Cities", rows: CITIES, columns: [{ header: "City", cell: (c) => c.name, sort: (c) => c.name, sorted: "descending" }] }));
    expect(names(view)).toEqual(["Oslo", "Bern", "Atlantis", "Athens"]);
    expect(CITIES[0]?.name).toBe("Oslo");
    view.dispose();
  });

  test("follows a signal or a function, and says when there is nothing", () => {
    const rows = $({ list: CITIES }, "list");
    const more = $(Mut(1));
    expectNoLeaks(() => {
      const view = show(() => {
        Table({ caption: "Cities", rows: () => rows.list, columns, empty: "No cities" });
      });
      rows.list = [];
      expect(view.get("td").textContent).toBe("No cities");
      expect(view.get("td").getAttribute("colspan")).toBe("2");
      expectAccessible(view);
      rows.list = CITIES.slice(0, 1);
      expect(names(view)).toEqual(["Oslo"]);
      view.dispose();
      const other = show(() => Table({ caption: "Some", rows: $(() => CITIES.slice(0, more.value)), columns }));
      more.value = 2;
      expect(names(other)).toEqual(["Oslo", "Atlantis"]);
      other.dispose();
    });
  });

  test("a cell can draw its own elements", () => {
    const pressed: string[] = [];
    const view = show(() => Table({ caption: "Cities", rows: CITIES, columns: [
      { header: "City", cell: (c) => c.name },
      { header: "Change", cell: (c) => Button({ label: `Remove ${c.name}`, onclick: () => pressed.push(c.name) }) },
    ] }));
    fire.click(view.all("td button")[2]!);
    expect(pressed).toEqual(["Bern"]);
    expectAccessible(view);
    view.dispose();
  });

  test("needs a caption and a column", () => {
    // @ts-expect-error no caption
    const unnamed: TableProps<City> = { rows: CITIES, columns };
    // @ts-expect-error no columns
    const bare: TableProps<City> = { caption: "Cities", rows: CITIES, columns: [] };
    expect([unnamed.rows, bare.rows]).toEqual([CITIES, CITIES]);
  });
});
