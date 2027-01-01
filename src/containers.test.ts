import { describe, expect, test } from "bun:test";
import { $, Mut, button, h1, input, main, p } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Accordion, Alert, Card, Dialog, Tabs, type CardProps, type DialogProps } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
const settled = (): Promise<void> => new Promise((done) => setTimeout(done, 0));

describe("Alert", () => {
  test("interrupts for errors and warnings only", () => {
    const view = show(() => {
      Alert({ text: "a" });
      Alert({ text: "b", severity: "success" });
      Alert({ text: "c", severity: "warning" });
      Alert({ text: "d", severity: "error", title: "Failed" });
    });
    expect(view.all(".fui-alert-region").map((el) => el.getAttribute("role"))).toEqual(["status", "status", "alert", "alert"]);
    expect(view.all("button")).toHaveLength(0);
    expectAccessible(view);
    view.dispose();
  });

  test("comes and goes inside an element that stays, and keeps the focus there", () => {
    const open = $(Mut(false));
    expectNoLeaks(() => {
      const view = show(() => Alert({ text: "Saved", open }));
      const region = view.get("[role=status]");
      expect(region.textContent).toBe("");
      open.value = true;
      expect(region.textContent).toBe("Information: Saved");
      const close = view.get("button");
      expect(close.getAttribute("aria-label")).toBe("Close");
      close.focus();
      fire.click(close);
      expect(open.value).toBe(false);
      expect(region.textContent).toBe("");
      expect(document.activeElement).toBe(region);
      view.dispose();
    });
  });
});

describe("Dialog", () => {
  const ui = (open: DialogProps["open"]) => () =>
    Dialog({ title: "Delete the file?", open, actions: () => void button("Keep it", () => (open.value = false)) }, () => p("You can't undo this."));

  test("opens and closes with the signal, and is named by its title", async () => {
    const open = $(Mut(false));
    const view = show(ui(open));
    await settled();
    const el = view.get("dialog");
    expect(el.open).toBe(false);
    open.value = true;
    expect(el.open).toBe(true);
    expect(view.get(`#${el.getAttribute("aria-labelledby")}`).textContent).toBe("Delete the file?");
    expectAccessible(view);
    fire.click(view.get("button"));
    expect(el.open).toBe(false);
    view.dispose();
  });

  test("Escape and a click on the backdrop turn the signal false; a click inside doesn't", async () => {
    const open = $(Mut(true));
    const view = show(ui(open));
    await settled();
    const el = view.get("dialog");
    expect(el.open).toBe(true);
    fire.click(view.get("p"));
    expect(open.value).toBe(true);
    fire.click(el);
    expect(open.value).toBe(false);
    open.value = true;
    el.close(); // what the browser does on Escape
    await settled();
    expect(open.value).toBe(false);
    view.dispose();
  });
});

describe("Accordion", () => {
  test("starts as told, and follows and writes a signal", () => {
    const open = $(Mut(false));
    expectNoLeaks(() => {
      const view = show(() => {
        Accordion({ title: "One", open: true, group: "faq" }, () => p("1"));
        Accordion({ title: "Two", open }, () => p("2"));
      });
      const [one, two] = view.all("details") as HTMLDetailsElement[];
      expect([one?.open, one?.getAttribute("name"), two?.open]).toEqual([true, "faq", false]);
      open.value = true;
      expect(two?.open).toBe(true);
      two!.open = false; // what the browser does on a press
      two!.dispatchEvent(new Event("toggle"));
      expect(open.value).toBe(false);
      expectAccessible(view);
      view.dispose();
    });
  });
});

describe("Card", () => {
  test("has a heading of the level asked for, and only the parts given", () => {
    const view = show(() => {
      h1("Trips");
      Card({ title: "Lisbon" });
      Card({ title: "Tram 28", level: 3, subtitle: "Lisbon", href: "#/tram", media: () => void p("picture"), actions: () => void button("Save tram 28", () => {}) }, () => p("Yellow."));
    });
    expect(view.get("h2").textContent).toBe("Lisbon");
    expect(view.get("h3 a").getAttribute("href")).toBe("#/tram");
    expect(view.all(".fui-card-actions")).toHaveLength(1);
    expect(view.all("article")).toHaveLength(2);
    expectAccessible(view);
    view.dispose();
  });
});

describe("Tabs", () => {
  const make = () => {
    const tab = $(Mut<"a" | "b" | "c">("a"));
    const view = show(() =>
      Tabs({ label: "Letters", value: tab, tabs: [
        { value: "a", label: "A", content: () => void input({ type: "text", ariaLabel: "Note" }) },
        { value: "b", label: "B", content: () => void p("Second") },
        { value: "c", label: "C", content: () => void p("Third") },
      ] }),
    );
    const tabs = view.all("[role=tab]");
    const shown = (): string[] => view.all("[role=tabpanel]").filter((el) => !el.hasAttribute("hidden")).map((el) => el.id);
    return { tab, view, tabs, shown };
  };

  test("ties each tab to its panel and shows one", () => {
    const { tab, view, tabs, shown } = make();
    expect(shown()).toEqual([tabs[0]!.getAttribute("aria-controls")!]);
    fire.click(tabs[1]!);
    expect(tab.value).toBe("b");
    expect(shown()).toEqual([tabs[1]!.getAttribute("aria-controls")!]);
    expect(tabs.map((t) => [t.getAttribute("aria-selected"), t.getAttribute("tabindex")])).toEqual([["false", "-1"], ["true", "0"], ["false", "-1"]]);
    expectAccessible(view);
    view.dispose();
  });

  test("the arrow keys go round, Home and End to the ends, and the focus follows", () => {
    const { tab, view, tabs } = make();
    tabs[0]!.focus();
    const press = (key: string): string => {
      fire.keydown(document.activeElement!, key);
      expect(document.activeElement?.textContent).toBe(tab.value.toUpperCase());
      return tab.value;
    };
    expect(["ArrowRight", "ArrowRight", "ArrowRight", "ArrowLeft", "Home", "End", "x"].map(press)).toEqual(["b", "c", "a", "c", "a", "c", "c"]);
    view.dispose();
  });

  test("when a control in a tab goes to another tab, the focus goes to that one", () => {
    const { tab, view, tabs } = make();
    view.get("input").focus();
    tab.value = "c";
    expect(document.activeElement).toBe(tabs[2]!);
    view.dispose();
  });

  test("keeps what was typed in a tab, and leaks nothing", () => {
    expectNoLeaks(() => {
      const { tab, view } = make();
      view.get("input").value = "draft";
      tab.value = "b";
      tab.value = "a";
      expect(view.get("input").value).toBe("draft");
      view.dispose();
    });
  });
});

test("a dialog or a card without a title doesn't compile", () => {
  // @ts-expect-error: no title
  const dialog: DialogProps = { open: $(Mut(false)) };
  // @ts-expect-error: no title
  const card: CardProps = { subtitle: "Lisbon" };
  expect([dialog, card]).toHaveLength(2);
});
