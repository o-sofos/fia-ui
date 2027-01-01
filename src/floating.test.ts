import { describe, expect, test } from "bun:test";
import { $, Mut, button, main, type Signal } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Button, Menu, Tooltip, type MenuItem, type TooltipControl } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
const key = (on: Element, name: string): KeyboardEvent => {
  const e = new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true });
  on.dispatchEvent(e);
  return e;
};
const focused = (): string => document.activeElement?.textContent ?? "";

describe("Menu", () => {
  const ui = (did: string[], paste?: Signal<boolean>) => () => {
    Menu({
      label: "Edit",
      items: [
        { label: "Cut", onclick: () => did.push(`cut, focus on ${focused()}`) },
        { label: "Copy", onclick: () => did.push("copy") },
        { label: "Paste", onclick: () => did.push("paste"), disabled: paste ?? false },
        { label: "Help", href: "#help" },
      ],
    });
    button("After");
  };

  test("opens with a click on its first line, and says whether it is open", () => {
    expectNoLeaks(() => {
      const view = show(ui([]));
      const opener = view.get("[aria-haspopup=menu]");
      const menu = view.get("[role=menu]");
      expect([menu.hidden, opener.getAttribute("aria-expanded"), opener.getAttribute("aria-controls")]).toEqual([true, "false", menu.id]);
      expect(view.get(`#${menu.getAttribute("aria-labelledby")}`)).toBe(opener);
      expectAccessible(view);
      fire.click(opener);
      expect([menu.hidden, opener.getAttribute("aria-expanded"), focused()]).toEqual([false, "true", "Cut"]);
      expectAccessible(view);
      fire.click(opener);
      expect(menu.hidden).toBe(true);
      view.dispose();
    });
  });

  test("the arrows open it at either end", () => {
    const view = show(ui([]));
    const opener = view.get("[aria-haspopup=menu]");
    expect(key(opener, "ArrowDown").defaultPrevented).toBe(true);
    expect(focused()).toBe("Cut");
    key(view.get("[role=menu]"), "Escape");
    key(opener, "ArrowUp");
    expect(focused()).toBe("Help");
    view.dispose();
  });

  test("arrows, Home, End and letters move, and go round", () => {
    const view = show(ui([]));
    fire.click(view.get("[aria-haspopup=menu]"));
    const went = ["ArrowUp", "ArrowDown", "ArrowDown", "End", "Home", "c", "c", "P", "x"].map((name) => {
      key(document.activeElement ?? document.body, name);
      return focused();
    });
    expect(went).toEqual(["Help", "Cut", "Copy", "Help", "Cut", "Copy", "Cut", "Paste", "Paste"]);
    view.dispose();
  });

  test("Escape closes it, returns to the button, and is not for what is around it", () => {
    const view = show(ui([]));
    const opener = view.get("[aria-haspopup=menu]");
    fire.click(opener);
    expect(key(document.activeElement ?? document.body, "Escape").defaultPrevented).toBe(true);
    expect([view.get("[role=menu]").hidden, document.activeElement === opener]).toEqual([true, true]);
    view.dispose();
  });

  test("Tab goes on from the button", () => {
    const view = show(ui([]));
    const opener = view.get("[aria-haspopup=menu]");
    fire.click(opener);
    expect(key(document.activeElement ?? document.body, "Tab").defaultPrevented).toBe(false);
    expect([view.get("[role=menu]").hidden, document.activeElement === opener]).toEqual([true, true]);
    view.dispose();
  });

  test("a line closes it, and then does its thing with the focus back on the button", () => {
    const did: string[] = [];
    const view = show(ui(did));
    fire.click(view.get("[aria-haspopup=menu]"));
    fire.click(view.all("[role=menuitem]")[0]!);
    expect(did).toEqual(["cut, focus on Edit"]);
    expect(view.get("[role=menu]").hidden).toBe(true);
    view.dispose();
  });

  test("a disabled line stays, and does nothing", () => {
    const did: string[] = [];
    const off = $(Mut(true));
    const view = show(ui(did, off));
    fire.click(view.get("[aria-haspopup=menu]"));
    const paste = view.all("[role=menuitem]")[2]!;
    expect(paste.getAttribute("aria-disabled")).toBe("true");
    fire.click(paste);
    expect([did, view.get("[role=menu]").hidden]).toEqual([[], false]);
    off.value = false;
    expect(paste.hasAttribute("aria-disabled")).toBe(false);
    fire.click(paste);
    expect(did).toEqual(["paste"]);
    view.dispose();
  });

  test("a press outside closes it, and so does the focus going elsewhere", () => {
    const view = show(ui([]));
    const menu = view.get("[role=menu]");
    const after = view.all("button").at(-1)!;
    fire.click(view.get("[aria-haspopup=menu]"));
    fire.click(after);
    expect(menu.hidden).toBe(true);
    fire.click(view.get("[aria-haspopup=menu]"));
    after.focus();
    expect(menu.hidden).toBe(true);
    view.dispose();
  });

  test("with an icon, the label is the button's name", () => {
    const view = show(() => Menu({ label: "More about Lisbon", icon: () => {}, items: [{ label: "Share", onclick: () => {} }] }));
    expect(view.get("[aria-haspopup=menu]").textContent).toBe("More about Lisbon");
    expectAccessible(view);
    view.dispose();
  });

  test("a line does something or leads somewhere, not both", () => {
    // @ts-expect-error a line has to do something
    const nothing: MenuItem = { label: "Nothing" };
    // @ts-expect-error not both
    const both: MenuItem = { label: "Both", href: "/", onclick: () => {} };
    expect([nothing.label, both.label]).toEqual(["Nothing", "Both"]);
  });
});

describe("Tooltip", () => {
  const ui = (text = "Everyone can see it") => () => {
    Tooltip({ text }, () => Button({ label: "Share", onclick: () => {} }));
    button("After");
  };

  test("shows on focus and under a pointer, and is tied to the control", () => {
    expectNoLeaks(() => {
      const view = show(ui());
      const tip = view.get("[role=tooltip]");
      const share = view.get("button");
      expect([tip.hidden, share.getAttribute("aria-describedby"), tip.textContent]).toEqual([true, tip.id, "Everyone can see it"]);
      share.focus();
      expect(tip.hidden).toBe(false);
      expectAccessible(view);
      view.all("button").at(-1)!.focus();
      expect(tip.hidden).toBe(true);
      const host = view.get(".fui-tooltip-host");
      host.dispatchEvent(new MouseEvent("mouseenter"));
      expect(tip.hidden).toBe(false);
      host.dispatchEvent(new MouseEvent("mouseleave"));
      expect(tip.hidden).toBe(true);
      view.dispose();
    });
  });

  test("Escape takes it away wherever the focus is, and only it", () => {
    const view = show(ui());
    const tip = view.get("[role=tooltip]");
    view.get(".fui-tooltip-host").dispatchEvent(new MouseEvent("mouseenter"));
    expect(key(document.body, "Escape").defaultPrevented).toBe(true);
    expect(tip.hidden).toBe(true);
    expect(key(document.body, "Escape").defaultPrevented).toBe(false);
    view.dispose();
  });

  test("doesn't say a name twice, and keeps what the control points at already", () => {
    const view = show(() => {
      Tooltip({ text: "Print" }, () => button({ ariaLabel: "Print" }, () => {}));
      Tooltip({ text: "More" }, () => button({ id: "two", ariaLabel: "Two", ariaDescribedBy: "two" }, () => {}));
    });
    const [one, two] = view.all("button");
    expect(one?.hasAttribute("aria-describedby")).toBe(false);
    expect(two?.getAttribute("aria-describedby")).toMatch(/^two fui-tooltip-\d+$/);
    view.dispose();
  });

  test("is for something a keyboard gets to", () => {
    // @ts-expect-error a div doesn't take the focus
    const control: TooltipControl = document.createElement("div");
    expect(control.tagName).toBe("DIV");
  });
});
