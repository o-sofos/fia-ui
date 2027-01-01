// What doesn't show on the screen: what people with a screen reader, a keyboard or a hand that isn't steady meet
import { afterEach, describe, expect, jest, test } from "bun:test";
import { $, Each, Mut, Show, button, input, li, main, p, queryAll, span, ul } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Accordion, Alert, Autocomplete, Badge, Checkbox, Chip, Dialog, Pagination, RadioGroup, Snackbar, Table, Tabs } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
const settled = (): Promise<void> => new Promise((done) => setTimeout(done, 0));
const described = (el: Element): string => (el.getAttribute("aria-describedby") ?? "").split(" ").map((id) => {
  const all = queryAll("[id]");
  return (all.ok ? all.value : []).find((other) => other.id === id)?.textContent ?? "?";
}).join(" ");

describe("What is said", () => {
  test("Alert says its kind, which the color and the icon show", () => {
    const view = show(() => {
      Alert({ text: "The card was declined.", severity: "error" });
      Alert({ text: "Guardado.", severity: "success", severityLabel: "Éxito" });
      Alert({ text: "Warning: the disk is full.", severity: "warning", severityLabel: "" });
    });
    expect(view.all(".fui-alert-region").map((el) => el.textContent)).toEqual(["Error: The card was declined.", "Éxito: Guardado.", "Warning: the disk is full."]);
    view.dispose();
  });

  test("Badge is part of what its button says, next to what the button said already", () => {
    const count = $(Mut(3));
    const view = show(() => {
      span("Mail", { id: "mail" });
      Badge({ count, label: (n) => `${n} unread` }, () => button("Inbox", { ariaDescribedBy: "mail" }));
      Badge({ count: 2, label: (n) => `${n} new` }, () => span("Ada"));
    });
    expect(described(view.get("button"))).toBe("Mail 3 unread");
    count.value = 0;
    expect([described(view.get("button")), view.all(".fui-badge").length]).toEqual(["Mail ", 1]);
    expectAccessible(view);
    view.dispose();
  });

  test("Pagination and Table say what a press did, and nothing before one", () => {
    const page = $(Mut(1));
    const view = show(() => {
      Pagination({ page, pages: 12 });
      Table({ caption: "Cities", rows: [{ name: "Oslo" }, { name: "Bern" }], columns: [{ header: "City", cell: (row) => row.name, sort: (row) => row.name }] });
    });
    const [paged, sorted] = view.all("[role=status]");
    const says = () => [paged?.textContent, sorted?.textContent];
    expect(says()).toEqual(["", ""]);
    page.value = 2;
    expect(says()).toEqual(["", ""]);
    fire.click(view.all("nav button").at(-1)!);
    expect(says()).toEqual(["Page 3", ""]);
    fire.click(view.get("th button"));
    expect(says()).toEqual(["Page 3", "City: sorted ascending"]);
    fire.click(view.get("th button"));
    expect(says()).toEqual(["Page 3", "City: sorted descending"]);
    // The dots are for the eye, and leave no empty line in the list
    expect(view.all("nav li[aria-hidden=true]").map((el) => el.textContent)).toEqual(["…"]);
    expectAccessible(view);
    view.dispose();
  });

  test("Autocomplete says that text which was no option is gone", () => {
    const value = $(Mut<"ath" | undefined>("ath"));
    const view = show(() => Autocomplete({ label: "City", value, options: [{ value: "ath", label: "Athens" }] }));
    const field = view.get("input");
    const status = view.get("[role=status]");
    field.focus();
    fire.input(field, "Atlantis ");
    field.blur();
    expect([field.value, status.textContent]).toEqual(["Athens", "Atlantis is not an option"]);
    field.focus();
    fire.input(field, "athens");
    expect(status.textContent).toBe("");
    field.blur();
    expect([field.value, status.textContent]).toEqual(["Athens", ""]);
    view.dispose();
  });

  test("Checkbox and Radio Group carry their help and their error", () => {
    const error = $(Mut(""));
    const view = show(() => {
      Checkbox({ label: "I agree", checked: $(Mut(false)), required: true, helper: "To the terms", error });
      RadioGroup({ label: "Delivery", value: $(Mut<"" | "post">("")), required: true, helper: "Free", error, options: [{ value: "post", label: "By post" }] });
    });
    const fields = [view.get("input[type=checkbox]"), view.get("fieldset")];
    expect(fields.map((el) => [described(el), el.hasAttribute("aria-invalid")])).toEqual([["To the terms", false], ["Free", false]]);
    expect([view.get("fieldset").getAttribute("role"), view.get("fieldset").getAttribute("aria-required")]).toEqual(["radiogroup", "true"]);
    error.value = "Choose";
    expect(fields.map((el) => [described(el), el.getAttribute("aria-invalid")])).toEqual([["Choose To the terms", "true"], ["Choose Free", "true"]]);
    expectAccessible(view);
    view.dispose();
  });

  test("Accordion's title can be a heading", () => {
    const view = show(() => {
      Accordion({ title: "Delivery", level: 3 }, () => p("Three days."));
      Accordion({ title: "Returns" }, () => p("Thirty days."));
    });
    expect(view.all("summary h3").map((el) => el.textContent)).toEqual(["Delivery"]);
    view.dispose();
  });

  test("Tabs name their panels also when a value has spaces", () => {
    const value = $(Mut<"my page" | "b">("my page"));
    const view = show(() => Tabs({ label: "Parts", value, tabs: [{ value: "my page", label: "Mine", content: () => p("1") }, { value: "b", label: "B", content: () => p("2") }] }));
    const panel = view.get("[role=tabpanel]");
    expect(view.get(`#${panel.getAttribute("aria-labelledby")}`).textContent).toBe("Mine");
    expect(view.get(`#${view.get("[role=tab]").getAttribute("aria-controls")}`)).toBe(panel);
    view.dispose();
  });
});

describe("Where the focus goes", () => {
  test("after the last chip, to what is left around it", () => {
    const list = $({ on: ["a", "b"] }, "on");
    const view = show(() => {
      Show(() => list.on.length > 0, () => ul({ ariaLabel: "Filters" }, () => {
        Each(() => list.on, (name) => void li(() => Chip({ label: name, onremove: () => (list.on = list.on.filter((other) => other !== name)) })));
      }));
    });
    const press = (at: number): void => {
      const el = view.all("button")[at]!;
      el.focus();
      fire.click(el);
    };
    press(0);
    expect(document.activeElement).toBe(view.get("button"));
    press(0);
    // The list went too
    expect(document.activeElement).toBe(view.get("main"));
    view.dispose();
  });

  test("Tabs follow the arrow keys as they look from right to left", () => {
    const value = $(Mut<"a" | "b" | "c">("a"));
    const view = show(() => Tabs({ label: "Parts", value, tabs: (["a", "b", "c"] as const).map((v) => ({ value: v, label: v, content: () => p(v) })) }));
    view.get("[role=tablist]").style.direction = "rtl";
    fire.keydown(view.get("[role=tab]"), "ArrowLeft");
    expect(value.value).toBe("b");
    fire.keydown(view.all("[role=tab]")[1]!, "ArrowRight");
    expect(value.value).toBe("a");
    view.dispose();
  });
});

describe("A dialog", () => {
  test("without actions has a button that closes it, after its content", async () => {
    const open = $(Mut(false));
    const view = show(() => Dialog({ title: "Rename", open, closeLabel: "Leave it" }, () => input({ ariaLabel: "Name" })));
    await settled();
    open.value = true;
    expect(view.get("dialog").hasAttribute("aria-describedby")).toBe(false);
    const close = view.get("dialog button");
    expect([close.getAttribute("aria-label"), view.get("input").compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING]).toEqual(["Leave it", 4]);
    expectAccessible(view);
    fire.click(close);
    expect(open.value).toBe(false);
    view.dispose();
  });

  test("says its text when that is all it has", async () => {
    const open = $(Mut(false));
    const view = show(() => Dialog({ title: "Delete?", open, actions: () => void button("Keep it", () => (open.value = false)) }, () => p("You can't undo this.")));
    await settled();
    open.value = true;
    expect(described(view.get("dialog"))).toBe("You can't undo this.");
    view.dispose();
  });

  test("stays open when text is selected with a drag that ends outside", async () => {
    const open = $(Mut(true));
    const view = show(() => Dialog({ title: "Terms", open }, () => p("Some text")));
    await settled();
    const el = view.get("dialog");
    const press = (on: Element): boolean => on.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    press(view.get("p"));
    fire.click(el);
    expect(open.value).toBe(true);
    press(el);
    fire.click(el);
    expect(open.value).toBe(false);
    view.dispose();
  });
});

describe("Snackbar", () => {
  afterEach(() => void jest.useRealTimers());

  test("with `stay` it waits to be closed", () => {
    jest.useFakeTimers();
    const open = $(Mut(true));
    const view = show(() => Snackbar({ text: "Sent", open, stay: true }));
    jest.advanceTimersByTime(600_000);
    expect([open.value, view.all("button").map((el) => el.getAttribute("aria-label"))]).toEqual([true, ["Close"]]);
    expectAccessible(view);
    fire.click(view.get("button"));
    expect(open.value).toBe(false);
    view.dispose();
  });
});

test("nothing of it leaks", () => {
  const text = $(Mut("a"));
  expectNoLeaks(() => {
    const view = show(() => {
      Badge({ count: 1, label: String }, () => button("x"));
      Checkbox({ label: "c", checked: $(Mut(false)), error: text });
      Snackbar({ text, open: $(Mut(true)), stay: true });
      Pagination({ page: $(Mut(1)), pages: 9 });
    });
    view.dispose();
  });
});
