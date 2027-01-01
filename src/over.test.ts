import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";
import { $, Mut, Show, button, main, p } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Dialog, Drawer, Snackbar, type DrawerProps, type SnackbarProps } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
const settled = (): Promise<void> => new Promise((done) => setTimeout(done, 0));

describe("Drawer", () => {
  test("opens with the signal, and its button, Escape and a press outside close it", async () => {
    const open = $(Mut(false));
    const view = show(() => Drawer({ title: "Filters", open, side: "right" }, () => p("In stock")));
    await settled();
    const el = view.get("dialog");
    expect(el.open).toBe(false);
    open.value = true;
    expect(el.open).toBe(true);
    expect(view.get(`#${el.getAttribute("aria-labelledby")}`).textContent).toBe("Filters");
    expectAccessible(view);
    fire.click(view.get("p"));
    expect(open.value).toBe(true);
    fire.click(view.get("button"));
    expect([open.value, el.open]).toEqual([false, false]);
    open.value = true;
    fire.click(el);
    expect(open.value).toBe(false);
    open.value = true;
    el.close(); // what Escape does
    await settled();
    expect(open.value).toBe(false);
    view.dispose();
  });

  test("needs a title", () => {
    // @ts-expect-error no title
    const unnamed: DrawerProps = { open: $(Mut(false)) };
    expect(unnamed.title).toBeUndefined();
  });
});

describe("Snackbar", () => {
  afterEach(() => void jest.useRealTimers());

  test("is said inside an element that stays, and goes after the time to read it", () => {
    jest.useFakeTimers();
    const open = $(Mut(false));
    const text = $(Mut("Sent"));
    expectNoLeaks(() => {
      const view = show(() => Snackbar({ text, open }));
      const region = view.get("[role=status]");
      expect(region.textContent).toBe("");
      open.value = true;
      expect([region.textContent, view.all("button").length]).toEqual(["Sent", 0]);
      expectAccessible(view);
      jest.advanceTimersByTime(4000);
      expect(open.value).toBe(true);
      // A new text gets its own time
      text.value = "Sent again";
      jest.advanceTimersByTime(4700);
      expect([open.value, region.textContent]).toEqual([true, "Sent again"]);
      jest.advanceTimersByTime(200);
      expect([open.value, region.textContent]).toEqual([false, ""]);
      open.value = true;
      view.dispose();
      jest.advanceTimersByTime(60_000);
      expect(open.value).toBe(true);
    });
  });

  test("with an action it stays, and gives the focus back", () => {
    jest.useFakeTimers();
    const open = $(Mut(false));
    const did: string[] = [];
    const action: SnackbarProps["action"] = { label: "Undo", onclick: () => did.push("undo") };
    const view = show(() => {
      button("Delete", () => (open.value = true));
      Snackbar({ text: "Deleted", open, action });
    });
    const opener = view.get("button");
    for (const [which, done] of [[1, ["undo"]], [2, ["undo"]]] as const) {
      opener.focus();
      fire.click(opener);
      jest.advanceTimersByTime(600_000);
      expect(open.value).toBe(true);
      expectAccessible(view);
      const pressed = view.all("button")[which]!;
      pressed.focus();
      fire.click(pressed);
      expect([open.value, did, document.activeElement === opener]).toEqual([false, [...done], true]);
    }
    view.dispose();
  });

  // A modal dialog makes the rest of the page dead: outside of it, "Undo" can't be pressed
  describe("with a dialog", () => {
    const action = { label: "Undo", onclick: () => {} };
    // The test's DOM doesn't know `:modal`. Every dialog here opens with showModal().
    beforeEach(() => {
      Object.defineProperty(HTMLDialogElement.prototype, "matches", {
        configurable: true,
        value(this: HTMLDialogElement, selector: string): boolean {
          return selector === ":modal" ? this.open : Element.prototype.matches.call(this, selector);
        },
      });
    });
    afterEach(() => void Reflect.deleteProperty(HTMLDialogElement.prototype, "matches"));
    /** Longer than it waits before it says the message in a new place */
    const said = (): Promise<void> => new Promise((done) => setTimeout(done, 200));

    test("one that is already there moves into a dialog that opens, and back", async () => {
      const open = $(Mut(true));
      const asks = $(Mut(false));
      const text = $(Mut("Deleted"));
      const view = show(() => {
        Dialog({ title: "Sure?", open: asks }, () => p("Really?"));
        Snackbar({ text, open, action });
      });
      const [dialog, region] = [view.get("dialog"), view.get("[role=status]")];
      const place = region.parentElement;
      await said();
      asks.value = true;
      await settled();
      // The words stay: they were said already
      expect([dialog.contains(region), region.textContent]).toEqual([true, "DeletedUndo"]);
      expectAccessible(view);
      text.value = "Deleted two";
      expect(region.textContent).toBe("Deleted twoUndo");
      asks.value = false;
      await settled();
      expect([region.parentElement === place, region.textContent]).toEqual([true, "Deleted twoUndo"]);
      view.dispose();
    });

    test("one that shows at the same moment as the dialog is said once it is in there", async () => {
      const open = $(Mut(false));
      const asks = $(Mut(false));
      const view = show(() => {
        Drawer({ title: "Cart", open: asks }, () => p("Empty"));
        Snackbar({ text: "Removed", open, action });
      });
      await settled();
      open.value = true;
      asks.value = true;
      await settled();
      const region = view.get("[role=status]");
      expect([view.get("dialog").contains(region), region.textContent]).toEqual([true, "Undo"]);
      await said();
      expect(region.textContent).toBe("RemovedUndo");
      view.dispose();
    });

    test("it is in the dialog that opened last, wherever that is on the page", async () => {
      const [first, second] = [$(Mut(false)), $(Mut(false))];
      const view = show(() => {
        Dialog({ title: "Second", open: second }, () => p("2"));
        Dialog({ title: "First", open: first }, () => p("1"));
        Snackbar({ text: "Saved", open: $(Mut(true)), action });
      });
      /** Its place among the dialogs, in the page's order; -1 outside of them */
      const where = (): number => view.all("dialog").findIndex((el) => el.contains(view.get("[role=status]")));
      const seen: number[] = [];
      for (const change of [() => (first.value = true), () => (second.value = true), () => (second.value = false), () => (first.value = false)]) {
        await settled();
        change();
        await settled();
        seen.push(where());
      }
      expect(seen).toEqual([1, 0, 1, -1]);
      view.dispose();
    });

    test("it isn't lost with a dialog that is taken away, nor left in one", async () => {
      const [there, asks, page] = [$(Mut(true)), $(Mut(false)), $(Mut(true))];
      const view = show(() => {
        Show(there, () => Dialog({ title: "Sure?", open: asks }, () => p("Really?")));
        Show(page, () => Snackbar({ text: "Saved", open: $(Mut(true)), action }));
      });
      await settled();
      asks.value = true;
      await settled();
      expect(view.all("dialog [role=status]").length).toBe(1);
      there.value = false;
      await settled();
      expect([view.all("dialog").length, view.all("[role=status]").length]).toEqual([0, 1]);
      asks.value = false;
      there.value = true;
      await settled();
      asks.value = true;
      await settled();
      expect(view.all("dialog [role=status]").length).toBe(1);
      page.value = false;
      await settled();
      expect(view.all("[role=status]").length).toBe(0);
      view.dispose();
    });
  });
});
