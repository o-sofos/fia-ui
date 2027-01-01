import { afterEach, describe, expect, jest, test } from "bun:test";
import { $, Mut, button, main, p } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Drawer, Snackbar, type DrawerProps, type SnackbarProps } from "./mod";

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
});
