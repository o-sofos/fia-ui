import { describe, expect, test } from "bun:test";
import { $, Mut, form, main } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { NumberField } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
type View = ReturnType<typeof render>;
const named = (view: View, name: string): HTMLButtonElement => view.all("button").find((el) => (el.getAttribute("aria-label") ?? el.textContent) === name)!;

describe("NumberField", () => {
  const number = (at?: number) => $(Mut<number | undefined>(at));

  test("shows the signal and writes what is typed, also out of range", () => {
    const value = number(2);
    expectNoLeaks(() => {
      const view = show(() => NumberField({ label: "Guests", value, min: 1, max: 8, name: "guests", required: true, helper: "8 at most." }));
      const field = view.get("input");
      expect([field.value, field.type, field.min, field.max, field.step, field.name, field.required, field.getAttribute("inputmode")]).toEqual(["2", "number", "1", "8", "1", "guests", true, "numeric"]);
      expect([view.get("label").getAttribute("for"), view.get(`#${field.getAttribute("aria-describedby")}`).textContent]).toEqual([field.id, "8 at most."]);
      expectAccessible(view);
      fire.input(field, "12");
      expect([value.value, field.value]).toEqual([12, "12"]);
      fire.input(field, "");
      expect(value.value).toBeUndefined();
      value.value = 5;
      expect(field.value).toBe("5");
      value.value = undefined;
      expect(field.value).toBe("");
      view.dispose();
    });
  });

  test("leaves the same number as it is typed", () => {
    const value = number();
    const view = show(() => NumberField({ label: "Weight in kg", value, min: 0, step: 0.05 }));
    const field = view.get("input");
    for (const text of ["1", "1.0", "1.05"]) {
      fire.input(field, text);
      expect(field.value).toBe(text);
    }
    expect([value.value, field.getAttribute("inputmode")]).toEqual([1.05, "decimal"]);
    view.dispose();
  });

  test("the buttons go to the next step, stop at the ends, and say the number", () => {
    const value = number();
    const view = show(() => NumberField({ label: "Guests", value, min: 1, max: 3 }));
    const [less, more] = [named(view, "Decrease Guests"), named(view, "Increase Guests")];
    const seen: unknown[] = [];
    for (const el of [more, more, more, more, less, less, less]) {
      fire.click(el);
      seen.push(value.value);
    }
    expect(seen).toEqual([1, 2, 3, 3, 2, 1, 1]);
    expect([less.getAttribute("aria-disabled"), more.hasAttribute("aria-disabled"), view.get("[role=status]").textContent]).toEqual(["true", false, "1"]);
    expectAccessible(view);
    // What was typed: back into the range with one press, and never the other way
    value.value = 40;
    fire.click(more);
    expect(value.value).toBe(40);
    fire.click(less);
    expect(value.value).toBe(3);
    view.dispose();
  });

  test.each([
    [{ step: 0.1 }, 0.2, 0.3, 0.1],
    [{ step: 5, min: 0 }, 7, 10, 5],
    [{ step: 4, min: 1, max: 10 }, 9, 9, 5],
    [{ step: 0.5, min: -1 }, 0, 0.5, -0.5],
    [{ step: 1e-7 }, 0, 1e-7, -1e-7],
    [{}, undefined, 1, -1],
    [{ min: 0 }, undefined, 1, 0],
    [{ max: -5 }, undefined, -5, -5],
  ] as const)("steps of %p from %p go up to %p and down to %p", (props, from, up, down) => {
    const value = number(from);
    const view = show(() => NumberField({ label: "N", value, ...props }));
    fire.click(named(view, "Increase N"));
    expect(value.value).toBe(up);
    value.value = from;
    fire.click(named(view, "Decrease N"));
    expect(value.value).toBe(down);
    view.dispose();
  });

  test("a phone's keyboard has a minus where one is needed", () => {
    const view = show(() => {
      NumberField({ label: "A", value: number() });
      NumberField({ label: "B", value: number(), min: -5 });
    });
    expect(view.all("input").map((el) => el.getAttribute("inputmode"))).toEqual([null, null]);
    view.dispose();
  });

  test("disabled reaches all of it, and the buttons don't send a form", () => {
    let sent = 0;
    const off = $(Mut(true));
    const view = show(() => form({ onsubmit: (e) => { e.preventDefault(); sent++; } }, () => void NumberField({ label: "N", value: number(1), disabled: off })));
    expect([view.get("input").disabled, ...view.all("button").map((el) => el.disabled)]).toEqual([true, true, true]);
    off.value = false;
    fire.click(named(view, "Increase N"));
    expect([sent, view.get("input").value]).toEqual([0, "2"]);
    view.dispose();
  });

  // Chrome counts with the wheel in a field that has the focus, unless it is read-only
  test("scrolling over it changes nothing", async () => {
    const view = show(() => NumberField({ label: "N", value: number(1) }));
    const field = view.get("input");
    field.dispatchEvent(new Event("wheel", { bubbles: true }));
    expect(field.readOnly).toBe(true);
    await Bun.sleep(1);
    expect(field.readOnly).toBe(false);
    view.dispose();
  });
});
