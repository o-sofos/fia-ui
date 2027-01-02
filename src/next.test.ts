import { describe, expect, test } from "bun:test";
import { $, Mut, button, form, input, main, p, span } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { BottomNavigation, CheckboxGroup, DateField, FileField, Menu, Popover, Rating, Stars, Timeline, TimelineItem, TreeView, createFiles, type CheckboxGroupProps, type DateFieldProps, type FileFieldProps, type PopoverProps, type RatingProps, type TreeViewProps } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
type View = ReturnType<typeof render>;
const named = (view: View, name: string): HTMLButtonElement => view.all("button").find((el) => (el.getAttribute("aria-label") ?? el.textContent) === name)!;
const key = (on: Element, name: string): KeyboardEvent => {
  const e = new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true });
  on.dispatchEvent(e);
  return e;
};
const focused = (): string => document.activeElement?.getAttribute("aria-label") ?? document.activeElement?.textContent ?? "";

describe("DateField", () => {
  test("shows the signal, writes what is chosen, and its range follows a signal", () => {
    const value = $(Mut("2027-04-02"));
    const min = $(Mut("2027-04-01"));
    const error = $(Mut(""));
    expectNoLeaks(() => {
      const view = show(() => DateField({ label: "Arrival", value, min, max: "2027-12-31", name: "arrival", required: true, autocomplete: "bday", helper: "Any day.", error }));
      const field = view.get("input");
      expect([field.type, field.value, field.min, field.max, field.name, field.required, field.getAttribute("autocomplete")]).toEqual(["date", "2027-04-02", "2027-04-01", "2027-12-31", "arrival", true, "bday"]);
      fire.input(field, "2027-05-01");
      expect(value.value).toBe("2027-05-01");
      value.value = "2027-06-01";
      min.value = "2027-05-05";
      expect([field.value, field.min]).toEqual(["2027-06-01", "2027-05-05"]);
      error.value = "Too late.";
      expect([field.getAttribute("aria-invalid"), view.get("[role=alert]").textContent]).toEqual(["true", "Too late."]);
      expectAccessible(view);
      view.dispose();
    });
  });

  test("doesn't write to a field that is half filled in", () => {
    const value = $(Mut("2027-04-02"));
    const view = show(() => DateField({ label: "Arrival", value }));
    const field = view.get("input");
    const wrote: string[] = [];
    let now = field.value;
    Object.defineProperty(field, "value", { configurable: true, get: () => now, set: (to: string) => void wrote.push((now = to)) });
    // The month is gone: the browser says "", and still shows the rest
    now = "";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    expect([value.value, wrote]).toEqual(["", []]);
    value.value = "2027-01-01";
    expect(wrote).toEqual(["2027-01-01"]);
    view.dispose();
  });
});

describe("Rating", () => {
  test("is a group of radio buttons, filled up to the chosen one", () => {
    const value = $(Mut(0));
    const error = $(Mut(""));
    expectNoLeaks(() => {
      const view = show(() => Rating({ label: "Your stay", value, max: 3, required: true, error }));
      const radios = view.all("input");
      const on = () => view.all(".fui-rate-on").length;
      expect([radios.map((el) => [el.type, el.value, el.checked, el.labels?.[0]?.textContent]), on()]).toEqual([[["radio", "1", false, "1 star"], ["radio", "2", false, "2 stars"], ["radio", "3", false, "3 stars"]], 0]);
      expect(new Set(radios.map((el) => el.name)).size).toBe(1);
      fire.click(radios[1]!);
      expect([value.value, on()]).toEqual([2, 2]);
      value.value = 3;
      expect([radios[2]!.checked, on()]).toEqual([true, 3]);
      error.value = "Choose one.";
      const group = view.get("fieldset");
      expect([group.getAttribute("aria-invalid"), view.get(`#${group.getAttribute("aria-describedby")}`).textContent]).toEqual(["true", "Choose one."]);
      expectAccessible(view);
      view.dispose();
    });
  });

  test("Stars say their number, and stay within what there is", () => {
    const value = $(Mut(4.3));
    const view = show(() => {
      Stars({ value });
      Stars({ value: 9, max: 3, label: (n, all) => `${n}/${all}` });
    });
    const [one, two] = view.all("[role=img]");
    const width = (el: Element | undefined) => (el?.lastElementChild as HTMLElement | null)?.style.getPropertyValue("--filled");
    expect([one?.getAttribute("aria-label"), Math.round(parseFloat(width(one) ?? "")), two?.getAttribute("aria-label"), width(two)]).toEqual(["4.3 of 5 stars", 86, "9/3", "100%"]);
    value.value = 1;
    expect([one?.getAttribute("aria-label"), width(one)]).toEqual(["1 of 5 stars", "20%"]);
    expectAccessible(view);
    view.dispose();
  });
});

describe("CheckboxGroup", () => {
  test("adds and takes away, and follows the state", () => {
    const form = $({ days: ["sat"] as ("fri" | "sat" | "sun")[] }, "days");
    const error = $(Mut(""));
    expectNoLeaks(() => {
      const view = show(() => CheckboxGroup({ label: "Days", name: "day", helper: "One at least.", error, value: () => form.days, onchange: (days) => (form.days = days), options: [{ value: "fri", label: "Friday" }, { value: "sat", label: "Saturday" }, { value: "sun", label: "Sunday", disabled: true }] }));
      const boxes = view.all("input");
      const checked = () => boxes.map((el) => el.checked);
      expect([checked(), boxes.map((el) => el.disabled), boxes.map((el) => el.name)]).toEqual([[false, true, false], [false, false, true], ["day", "day", "day"]]);
      fire.click(boxes[0]!);
      expect([[...form.days], checked()]).toEqual([["sat", "fri"], [true, true, false]]);
      fire.click(boxes[1]!);
      expect([[...form.days], checked()]).toEqual([["fri"], [true, false, false]]);
      form.days = ["sun"];
      expect(checked()).toEqual([false, false, true]);
      error.value = "Choose one.";
      expect([boxes.map((el) => el.getAttribute("aria-invalid")), view.get("fieldset").getAttribute("aria-describedby")?.split(" ").length]).toEqual([["true", "true", "true"], 2]);
      expectAccessible(view);
      view.dispose();
    });
  });

  test("shows what the state says when a change isn't kept", () => {
    const view = show(() => CheckboxGroup({ label: "Days", value: () => ["sat"], onchange: () => {}, options: [{ value: "sat", label: "Saturday" }] }));
    fire.click(view.get("input"));
    expect(view.get("input").checked).toBe(true);
    view.dispose();
  });
});

describe("FileField", () => {
  const file = (name: string, bytes = 1) => new File(["x".repeat(bytes)], name, { lastModified: 1 });
  const choose = (field: HTMLInputElement, ...all: File[]): void => {
    const data = new DataTransfer();
    for (const one of all) data.items.add(one);
    field.files = data.files;
    field.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const inField = (field: HTMLInputElement) => Array.from(field.files ?? []).map((one) => one.name);

  test("adds files, once each, and keeps the browser's field the same", () => {
    const files = createFiles();
    expectNoLeaks(() => {
      const view = show(() => FileField({ label: "Photos", files, multiple: true, accept: "image/*", name: "photos" }));
      const field = view.get("input");
      const words = () => view.all(".fui-file-name").map((el) => el.textContent);
      expect([field.type, field.multiple, field.accept, field.name, view.get("ul").hidden]).toEqual(["file", true, "image/*", "photos", true]);
      expect((field.getAttribute("aria-labelledby") ?? "").split(" ").map((id) => view.get(`#${id}`).textContent)).toEqual(["Photos", "Choose files or drop them here"]);
      const a = file("a.jpg", 1500);
      choose(field, a);
      expect([files.all[0] === a, words(), view.get("[role=status]").textContent, view.get("ul").hidden]).toEqual([true, ["a.jpg"], "a.jpg", false]);
      expect(view.get(".fui-file-size").textContent).toMatch(/1[.,]5/);
      choose(field, file("a.jpg", 1500), file("b.jpg"));
      expect(view.all(".fui-file-size")[1]?.textContent).not.toBe("");
      expect([words(), inField(field)]).toEqual([["a.jpg", "b.jpg"], ["a.jpg", "b.jpg"]]);
      // Closed without choosing: some browsers empty the field
      choose(field);
      expect([words(), inField(field)]).toEqual([["a.jpg", "b.jpg"], ["a.jpg", "b.jpg"]]);
      expectAccessible(view);
      files.set([]);
      expect([words(), inField(field)]).toEqual([[], []]);
      view.dispose();
    });
  });

  test("one file takes the place of the one before", () => {
    const files = createFiles();
    const view = show(() => FileField({ label: "Letter", files }));
    choose(view.get("input"), file("a.pdf"));
    choose(view.get("input"), file("b.pdf"));
    expect([files.all.map((one) => one.name), inField(view.get("input"))]).toEqual([["b.pdf"], ["b.pdf"]]);
    view.dispose();
  });

  test("taking one away moves the focus on", () => {
    const files = createFiles();
    const view = show(() => FileField({ label: "Photos", files, multiple: true }));
    files.set([file("a"), file("b"), file("c")]);
    const remove = (name: string): string => {
      named(view, `Remove ${name}`).focus();
      fire.click(named(view, `Remove ${name}`));
      return focused();
    };
    expect([remove("b"), remove("c"), remove("a"), document.activeElement === view.get("input")]).toEqual(["Remove c", "Remove a", "", true]);
    expect(files.all.length).toBe(0);
    view.dispose();
  });
});

describe("Popover", () => {
  const ui = () => {
    Popover({ label: "Filters" }, (close) => {
      input({ type: "text", ariaLabel: "Name" });
      Menu({ label: "Sort", items: [{ label: "By name", onclick: () => {} }] });
      button("Done", close);
    });
    button("After");
  };

  test("opens and closes with its button, and says so", () => {
    expectNoLeaks(() => {
      const view = show(ui);
      const opener = named(view, "Filters");
      const box = view.get("[role=group]");
      expect([box.hidden, opener.getAttribute("aria-expanded"), opener.getAttribute("aria-controls") === box.id, box.getAttribute("aria-label")]).toEqual([true, "false", true, "Filters"]);
      fire.click(opener);
      expect([box.hidden, opener.getAttribute("aria-expanded")]).toEqual([false, "true"]);
      expectAccessible(view);
      fire.click(named(view, "Done"));
      expect([box.hidden, document.activeElement === opener]).toEqual([true, true]);
      fire.click(opener);
      fire.click(opener);
      expect(box.hidden).toBe(true);
      view.dispose();
    });
  });

  test("Escape closes the inner menu first, then the box", () => {
    const view = show(ui);
    const box = view.get("[role=group]");
    fire.click(named(view, "Filters"));
    fire.click(named(view, "Sort"));
    key(document.activeElement ?? document.body, "Escape");
    expect([view.get("[role=menu]").hidden, box.hidden]).toEqual([true, false]);
    expect(key(document.activeElement ?? document.body, "Escape").defaultPrevented).toBe(true);
    expect([box.hidden, document.activeElement === named(view, "Filters")]).toEqual([true, true]);
    view.dispose();
  });

  test("closes when the focus or a press goes somewhere else, and not inside", () => {
    const view = show(ui);
    const box = view.get("[role=group]");
    const after = named(view, "After");
    fire.click(named(view, "Filters"));
    view.get("input").focus();
    fire.click(view.get("input"));
    expect(box.hidden).toBe(false);
    after.focus();
    expect(box.hidden).toBe(true);
    fire.click(named(view, "Filters"));
    fire.click(after);
    expect(box.hidden).toBe(true);
    view.dispose();
  });
});

describe("Timeline", () => {
  test("is a list in order, with times for machines", () => {
    const view = show(() => Timeline({ label: "Parcel" }, () => {
      TimelineItem({ label: "Delivered", time: "Today", dateTime: "2027-04-02", text: "At the door", color: "success", icon: () => span("x") }, () => void p("More"));
      TimelineItem({ label: "Sent" });
    }));
    expect([view.get("ol").getAttribute("aria-label"), view.all("li").length, view.get("time").getAttribute("datetime"), view.get(".fui-event-body").textContent]).toEqual(["Parcel", 2, "2027-04-02", "DeliveredTodayAt the doorMore"]);
    expect(view.all(".fui-event-dot").every((el) => el.getAttribute("aria-hidden") === "true")).toBe(true);
    expectAccessible(view);
    view.dispose();
  });
});

describe("TreeView", () => {
  const make = (value = $(Mut<string | undefined>(undefined))) => {
    const view = show(() => TreeView({ label: "Files", value, items: [
      { value: "src", label: "src", items: [{ value: "ui", label: "ui", items: [{ value: "shell", label: "shell.ts" }] }, { value: "main", label: "main.ts" }] },
      { value: "readme", label: "README.md" },
      { value: "license", label: "LICENSE" },
    ] }));
    const shown = () => view.all("[role=treeitem]").filter((el) => !el.hidden).map((el) => el.textContent);
    const press = (...names: string[]) => names.map((name) => {
      expect(key(document.activeElement!, name).defaultPrevented).toBe(true);
      return focused();
    });
    return { value, view, shown, press };
  };

  test("says the level, the place and what is open", () => {
    const { view, value, shown } = make();
    const line = view.all("[role=treeitem]").map((el) => ["aria-level", "aria-posinset", "aria-setsize", "aria-expanded", "aria-selected", "tabindex"].map((name) => el.getAttribute(name)));
    expect(line).toEqual([["1", "1", "3", "false", "false", "0"], ["2", "1", "2", "false", "false", "-1"], ["3", "1", "1", null, "false", "-1"], ["2", "2", "2", null, "false", "-1"], ["1", "2", "3", null, "false", "-1"], ["1", "3", "3", null, "false", "-1"]]);
    expect(shown()).toEqual(["src", "README.md", "LICENSE"]);
    expectAccessible(view);
    fire.click(view.all("[role=treeitem]")[0]!);
    expect([value.value, shown()]).toEqual(["src", ["src", "ui", "main.ts", "README.md", "LICENSE"]]);
    expectAccessible(view);
    view.dispose();
  });

  test("the arrows move, open and close; Enter chooses; letters jump", () => {
    const { view, value, shown, press } = make();
    view.all("[role=treeitem]")[0]!.focus();
    expect(press("ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight")).toEqual(["src", "ui", "ui", "shell.ts", "shell.ts"]);
    expect(press("ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowLeft")).toEqual(["ui", "ui", "src", "src", "src"]);
    expect(shown()).toEqual(["src", "README.md", "LICENSE"]);
    expect(press("End", "ArrowDown", "Home", "ArrowUp", "ArrowDown", "l", "s", "x")).toEqual(["LICENSE", "LICENSE", "src", "src", "README.md", "LICENSE", "src", "src"]);
    press("Enter");
    expect([value.value, shown().length]).toEqual(["src", 5]);
    press("End", " ");
    expect([value.value, view.all("[tabindex='0']").map((el) => el.textContent)]).toEqual(["license", ["LICENSE"]]);
    view.dispose();
  });

  test("opens what is above a line chosen elsewhere", () => {
    const { view, value, shown } = make($(Mut<string | undefined>("shell")));
    expect(shown()).toContain("shell.ts");
    fire.click(view.all("[role=treeitem]")[0]!);
    expect(shown()).toEqual(["src", "README.md", "LICENSE"]);
    value.value = "main";
    expect([shown().includes("main.ts"), view.all("[tabindex='0']").map((el) => el.textContent)]).toEqual([true, ["main.ts"]]);
    view.dispose();
  });

  test("leaves nothing behind", () => {
    const value = $(Mut<string | undefined>(undefined));
    expectNoLeaks(() => make(value).view.dispose());
  });
});

describe("BottomNavigation", () => {
  test("is a list of links with words, and says which page it is", () => {
    const home = $(Mut(true));
    const view = render(() => {
      main(() => void p("Hello"));
      BottomNavigation({ sticky: true, links: [{ label: "Home", href: "/", icon: () => {}, current: home }, { label: "Saved", href: "/saved", icon: () => {} }] });
    });
    expect([view.get("nav").getAttribute("aria-label"), view.all("nav li a").map((el) => [el.textContent, el.getAttribute("href"), el.getAttribute("aria-current")])]).toEqual(["Main", [["Home", "/", "page"], ["Saved", "/saved", null]]]);
    home.value = false;
    expect(view.all("[aria-current]").length).toBe(0);
    expectAccessible(view);
    view.dispose();
  });
});

test("a form gets the chosen values", () => {
  const view = show(() => form(() => {
    DateField({ label: "Day", name: "day", value: $(Mut("2027-04-02")) });
    Rating({ label: "Stars", name: "stars", value: $(Mut(2)) });
    CheckboxGroup({ label: "With", name: "with", value: () => ["a", "b"], onchange: () => {}, options: [{ value: "a", label: "A" }, { value: "b", label: "B" }] });
  }));
  expect([...new FormData(view.get("form"))]).toEqual([["day", "2027-04-02"], ["stars", "2"], ["with", "a"], ["with", "b"]]);
  view.dispose();
});

test("names are required", () => {
  // @ts-expect-error no label
  const a: DateFieldProps = { value: $(Mut("")) };
  // @ts-expect-error no label
  const b: RatingProps = { value: $(Mut(0)) };
  // @ts-expect-error no label
  const c: CheckboxGroupProps<"a"> = { value: () => [], onchange: () => {}, options: [] };
  // @ts-expect-error no label
  const d: FileFieldProps = { files: createFiles() };
  // @ts-expect-error no label
  const e: PopoverProps = { icon: () => {} };
  // @ts-expect-error no label
  const f: TreeViewProps<"a"> = { value: $(Mut<"a" | undefined>("a")), items: [] };
  expect([a, b, c, d, e, f].length).toBe(6);
});
