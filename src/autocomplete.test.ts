import { describe, expect, test } from "bun:test";
import { $, Mut, button, main } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Autocomplete, type AutocompleteProps, type Option } from "./mod";

const CITIES = [{ value: "ath", label: "Athens" }, { value: "evo", label: "Évora" }, { value: "lis", label: "Lisbon" }, { value: "lju", label: "Ljubljana", disabled: true }, { value: "par is", label: "Paris" }] as const;
type City = (typeof CITIES)[number]["value"];

const press = (on: Element, key: string): boolean => {
  const e = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
  on.dispatchEvent(e);
  return e.defaultPrevented;
};

function setup(first?: City, more: Partial<AutocompleteProps<City>> = {}) {
  const value = $(Mut<City | undefined>(first));
  const view = render(() => main(() => {
    Autocomplete({ label: "City", value, options: CITIES, ...more });
    button("After");
  }));
  const field = view.get("input");
  return {
    value, view, field,
    list: () => view.all("[role=option]").map((el) => el.textContent),
    open: () => field.getAttribute("aria-expanded") === "true",
    /** What the arrow keys are at */
    at: () => {
      const id = field.getAttribute("aria-activedescendant");
      return id === null ? undefined : view.all("[role=option]").find((el) => el.id === id)?.textContent;
    },
    leave: () => view.all("button").at(-1)?.focus(),
  };
}

describe("Autocomplete", () => {
  test("finds while typing, without accents, and Enter takes the first match", () => {
    const { value, view, field, list, open, at } = setup();
    expect(open()).toBe(false);
    expectAccessible(view);
    fire.input(field, "EVO");
    expect([open(), list(), at()]).toEqual([true, ["Évora"], "Évora"]);
    expectAccessible(view);
    expect(press(field, "Enter")).toBe(true);
    expect([value.value, field.value, open(), at()]).toEqual(["evo", "Évora", false, undefined]);
    view.dispose();
  });

  test("arrows open it at the choice, go round, and leave out what is disabled", () => {
    const { view, field, at, list } = setup("lis");
    press(field, "ArrowDown");
    expect([at(), list().length]).toEqual(["Lisbon", 5]);
    const went = ["ArrowDown", "ArrowDown", "ArrowUp", "ArrowUp"].map((key) => (press(field, key), at()));
    expect(went).toEqual(["Paris", "Athens", "Paris", "Lisbon"]);
    view.dispose();
    const other = setup();
    press(other.field, "ArrowUp");
    expect(other.at()).toBe("Paris");
    other.view.dispose();
  });

  test("a click chooses, and says which one is chosen", () => {
    const { value, view, field, open } = setup();
    fire.click(field);
    const lisbon = view.all("[role=option]")[2]!;
    fire.click(view.all("[role=option]")[3]!);
    expect([value.value, open()]).toEqual([undefined, true]);
    fire.click(lisbon);
    expect([value.value, field.value, open(), lisbon.getAttribute("aria-selected")]).toEqual(["lis", "Lisbon", false, "true"]);
    view.dispose();
  });

  test("leaving the field keeps a whole label, and drops other text", () => {
    const { value, view, field, leave } = setup("lis");
    field.focus();
    fire.input(field, "athens ");
    leave();
    expect([value.value, field.value]).toEqual(["ath", "Athens"]);
    field.focus();
    fire.input(field, "Atlantis");
    leave();
    expect([value.value, field.value]).toEqual(["ath", "Athens"]);
    field.focus();
    fire.input(field, "");
    expect(value.value).toBeUndefined();
    leave();
    expect([value.value, field.value]).toEqual([undefined, ""]);
    view.dispose();
  });

  test("Escape closes the list only; the next one is for what is around it", () => {
    const { view, field, open } = setup();
    fire.input(field, "a");
    expect([press(field, "Escape"), open(), field.value]).toEqual([true, false, "a"]);
    expect(press(field, "Escape")).toBe(false);
    view.dispose();
  });

  test("says when nothing matches", () => {
    const { view, field, list } = setup(undefined, { empty: "No such city" });
    fire.input(field, "x");
    expect([list(), view.get("[role=status]").textContent]).toEqual([["No such city"], "No such city"]);
    // It is no option: the keys don't get to it and a press does nothing
    press(field, "ArrowDown");
    fire.click(view.get("[role=option]"));
    expect([field.hasAttribute("aria-activedescendant"), field.value]).toEqual([false, "x"]);
    expectAccessible(view);
    fire.input(field, "pa");
    expect(view.get("[role=status]").textContent).toBe("");
    view.dispose();
  });

  test("a form gets the value; the signal and the options can change", () => {
    const options = $({ list: CITIES as readonly Option<City>[] }, "list");
    expectNoLeaks(() => {
      const { value, view, field, list } = setup("lis", { name: "city", options: () => options.list, required: true });
      const sent = view.all("input")[1]!;
      expect([sent.name, sent.value, field.name, field.required]).toEqual(["city", "lis", "", true]);
      value.value = "ath";
      expect([sent.value, field.value]).toEqual(["ath", "Athens"]);
      options.list = [{ value: "ath", label: "Αθήνα" }];
      expect([field.value, list()]).toEqual(["Αθήνα", ["Αθήνα"]]);
      options.list = [...CITIES];
      view.dispose();
    });
  });

  test("ties its error and its keyboard to the field", () => {
    const { view, field } = setup(undefined, { error: "Choose a city", helper: "Where you live", inputMode: "search", enterKeyHint: "go" });
    expect([field.getAttribute("aria-invalid"), field.getAttribute("inputmode"), field.getAttribute("enterkeyhint")]).toEqual(["true", "search", "go"]);
    expect(field.getAttribute("aria-describedby")).toBe(`${field.id}-error ${field.id}-help`);
    expectAccessible(view);
    view.dispose();
  });
});
