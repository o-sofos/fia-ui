import { describe, expect, test } from "bun:test";
import { $, Mut, main } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Checkbox, RadioGroup, Select, Slider, Switch, TextField, type CheckboxProps, type SelectProps, type SliderProps, type TextFieldProps } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
const SIZES = [{ value: "s", label: "Small" }, { value: "m", label: "Medium" }, { value: "l", label: "Large", disabled: true }] as const;
type Size = (typeof SIZES)[number]["value"];

describe("TextField", () => {
  test("shows the signal and writes what is typed", () => {
    const value = $(Mut("Ada"));
    const view = show(() => TextField({ label: "Name", value, autocomplete: "name", name: "who", placeholder: "Ada Lovelace" }));
    const field = view.get("input");
    expect(field.value).toBe("Ada");
    expect(view.get("label").getAttribute("for")).toBe(field.id);
    expect([field.name, field.placeholder, field.getAttribute("autocomplete")]).toEqual(["who", "Ada Lovelace", "name"]);
    fire.input(field, "Grace");
    expect(value.value).toBe("Grace");
    value.value = "Hedy";
    expect(field.value).toBe("Hedy");
    expectAccessible(view);
    view.dispose();
  });

  test("ties its help and its error to the field", () => {
    const value = $(Mut(""));
    const error = $(Mut(""));
    expectNoLeaks(() => {
      const view = show(() => TextField({ label: "Email", type: "email", autocomplete: "email", value, error, helper: "We never share it." }));
      const field = view.get("input");
      const said = (): string[] => (field.getAttribute("aria-describedby") ?? "").split(" ").map((id) => view.get(`#${id}`).textContent ?? "");
      expect(field.hasAttribute("aria-invalid")).toBe(false);
      expect(said()).toEqual(["We never share it."]);
      error.value = "Enter an email like ana@example.org";
      expect(field.getAttribute("aria-invalid")).toBe("true");
      expect(said()).toEqual(["Enter an email like ana@example.org", "We never share it."]);
      expect(view.get("[role=alert]").textContent).toBe(error.value);
      expectAccessible(view);
      error.value = "";
      expect(field.hasAttribute("aria-invalid")).toBe(false);
      view.dispose();
    });
  });

  test("rows makes it a textarea; required and disabled reach the field", () => {
    const value = $(Mut("One"));
    const view = show(() => TextField({ label: "Note", value, rows: 3, required: true, disabled: true }));
    const field = view.get("textarea");
    expect([field.value, field.getAttribute("rows"), field.required, field.disabled]).toEqual(["One", "3", true, true]);
    fire.input(field, "Two");
    expect(value.value).toBe("Two");
    view.dispose();
  });

  test("says which keyboard a phone shows, only when asked to", () => {
    const view = show(() => {
      TextField({ label: "Code", value: $(Mut("")), inputMode: "numeric", enterKeyHint: "done", autocomplete: "one-time-code" });
      TextField({ label: "Note", value: $(Mut("")), rows: 2, enterKeyHint: "enter" });
      TextField({ label: "Email", value: $(Mut("")), type: "email", autocomplete: "email" });
    });
    expect(view.all("input, textarea").map((el) => [el.getAttribute("inputmode"), el.getAttribute("enterkeyhint")])).toEqual([["numeric", "done"], [null, "enter"], [null, null]]);
    // @ts-expect-error "none" would leave people without a keyboard
    const without: Pick<TextFieldProps, "inputMode"> = { inputMode: "none" };
    expect(without.inputMode).toBeDefined();
    view.dispose();
  });

  test("each has ids of its own", () => {
    const view = show(() => {
      TextField({ label: "One", value: $(Mut("")), helper: "a" });
      TextField({ label: "Two", value: $(Mut("")), helper: "b" });
    });
    const ids = view.all("[id]").map((el) => el.id);
    expect(new Set(ids).size).toBe(ids.length);
    view.dispose();
  });
});

describe("Select", () => {
  test("shows the signal and writes the choice", () => {
    const value = $(Mut<Size>("m"));
    expectNoLeaks(() => {
      const view = show(() => Select({ label: "Size", value, options: SIZES }));
      const field = view.get("select");
      expect(field.value).toBe("m");
      fire.change(field, "s");
      expect(value.value).toBe("s");
      value.value = "m";
      expect(field.value).toBe("m");
      expect(view.all("option").map((o) => o.hasAttribute("disabled"))).toEqual([false, false, true]);
      expectAccessible(view);
      view.dispose();
    });
  });
});

describe("Checkbox", () => {
  test("follows and writes the signal", () => {
    const checked = $(Mut(false));
    expectNoLeaks(() => {
      const view = show(() => Checkbox({ label: "Agree", checked, name: "agree", required: true }));
      const box = view.get("input");
      fire.click(box);
      expect(checked.value).toBe(true);
      checked.value = false;
      expect(box.checked).toBe(false);
      expect([box.name, box.required]).toEqual(["agree", true]);
      expectAccessible(view);
      view.dispose();
    });
  });

  test("shows a dash while indeterminate", () => {
    const some = $(Mut(true));
    const view = show(() => Checkbox({ label: "All", checked: $(Mut(false)), indeterminate: some }));
    expect(view.get("input").indeterminate).toBe(true);
    some.value = false;
    expect(view.get("input").indeterminate).toBe(false);
    view.dispose();
  });
});

describe("Checkbox with onchange", () => {
  test("leaves the state to its owner, and shows what that says", () => {
    const [a, b] = [$(Mut(true)), $(Mut(false))];
    const all = $(() => a.value && b.value);
    const view = show(() => Checkbox({ label: "All", checked: all, onchange: (on) => { a.value = on; b.value = on; } }));
    const box = view.get("input");
    fire.click(box);
    expect([a.value, b.value, box.checked]).toEqual([true, true, true]);
    b.value = false;
    expect(box.checked).toBe(false);
    view.dispose();
  });

  test("a change its owner refuses doesn't stay on the box", () => {
    const view = show(() => Checkbox({ label: "All", checked: $(false), onchange: () => {} }));
    fire.click(view.get("input"));
    expect(view.get("input").checked).toBe(false);
    view.dispose();
  });
});

describe("Switch", () => {
  test("is a switch that says whether it is on", () => {
    const checked = $(Mut(false));
    expectNoLeaks(() => {
      const view = show(() => Switch({ label: "Sound", checked }));
      const el = view.get("button");
      expect([el.getAttribute("role"), el.getAttribute("aria-checked"), el.textContent]).toEqual(["switch", "false", "Sound"]);
      fire.click(el);
      expect(checked.value).toBe(true);
      expect(el.getAttribute("aria-checked")).toBe("true");
      expectAccessible(view);
      view.dispose();
    });
  });
});

test("a disabled Switch can be reached and says so, and a press does nothing", () => {
  const checked = $(Mut(true));
  const disabled = $(Mut(true));
  const view = show(() => Switch({ label: "Sound", checked, disabled }));
  const el = view.get("button");
  expect([el.getAttribute("aria-disabled"), el.disabled]).toEqual(["true", false]);
  fire.click(el);
  expect(checked.value).toBe(true);
  expectAccessible(view);
  disabled.value = false;
  fire.click(el);
  expect([checked.value, el.hasAttribute("aria-disabled")]).toEqual([false, false]);
  view.dispose();
});

describe("RadioGroup", () => {
  test("is a named group in which one is chosen", () => {
    const value = $(Mut<Size>("m"));
    expectNoLeaks(() => {
      const view = show(() => RadioGroup({ label: "Size", value, options: SIZES }));
      const radios = view.all("input[type=radio]") as HTMLInputElement[];
      expect(view.get("legend").textContent).toBe("Size");
      expect(radios.map((r) => r.checked)).toEqual([false, true, false]);
      expect(new Set(radios.map((r) => r.name)).size).toBe(1);
      expect(radios[2]?.disabled).toBe(true);
      fire.click(radios[0]!);
      expect(value.value).toBe("s");
      expectAccessible(view);
      view.dispose();
    });
  });

  test("two groups don't share a name", () => {
    const view = show(() => {
      RadioGroup({ label: "One", value: $(Mut<Size>("m")), options: SIZES });
      RadioGroup({ label: "Two", value: $(Mut<Size>("s")), options: SIZES });
    });
    expect(new Set(view.all("input").map((r) => r.getAttribute("name"))).size).toBe(2);
    view.dispose();
  });
});

describe("Slider", () => {
  test("shows, says and writes the number", () => {
    const value = $(Mut(5));
    expectNoLeaks(() => {
      const view = show(() => Slider({ label: "Time", value, min: 0, max: 20, step: 5, format: (n) => `${n} minutes` }));
      const el = view.get("input");
      expect([el.min, el.max, el.step, el.value]).toEqual(["0", "20", "5", "5"]);
      expect(el.getAttribute("aria-valuetext")).toBe("5 minutes");
      expect(el.style.getPropertyValue("--filled")).toBe("25%");
      fire.input(el, "10");
      expect(value.value).toBe(10);
      expect(view.get(".fui-slider-value").textContent).toBe("10 minutes");
      expect(el.style.getPropertyValue("--filled")).toBe("50%");
      expectAccessible(view);
      view.dispose();
    });
  });

  test("a range above 100 starts at its own value", () => {
    const view = show(() => Slider({ label: "Price", value: $(Mut(500)), min: 100, max: 900, step: 50 }));
    expect(view.get("input").value).toBe("500");
    view.dispose();
  });
});

test("a field without a label doesn't compile, nor an option the signal can't hold", () => {
  // @ts-expect-error: no label
  const text: TextFieldProps = { value: $(Mut("")) };
  // @ts-expect-error: no label
  const box: CheckboxProps = { checked: $(Mut(false)) };
  // @ts-expect-error: no label
  const slider: SliderProps = { value: $(Mut(1)) };
  // @ts-expect-error: "x" isn't one of the values
  const size: SelectProps<Size> = { label: "Size", value: $(Mut<Size>("m")), options: [{ value: "x", label: "X" }] };
  expect([text, box, slider, size]).toHaveLength(4);
});
