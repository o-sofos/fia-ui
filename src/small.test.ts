import { describe, expect, test } from "bun:test";
import { $, Each, Mut, li, main, ul } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Avatar, Badge, Breadcrumbs, Button, Chip, Pagination, Progress, type BadgeProps, type ProgressProps } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));

describe("Progress", () => {
  test("a line says how far it is, or that nobody knows", () => {
    const value = $(Mut<number | undefined>(undefined));
    expectNoLeaks(() => {
      const view = show(() => Progress({ label: "Uploading", value }));
      const bar = view.get("progress");
      expect([bar.hasAttribute("value"), bar.hasAttribute("aria-valuetext")]).toEqual([false, false]);
      expectAccessible(view);
      value.value = 25;
      expect([bar.value, bar.max, bar.getAttribute("aria-valuetext"), view.get(".fui-slider-value").textContent]).toEqual([25, 100, "25%", "25%"]);
      value.value = 400;
      expect(bar.value).toBe(100);
      value.value = undefined;
      expect([bar.hasAttribute("value"), view.get(".fui-slider-value").textContent]).toEqual([false, ""]);
      expect(view.get("label").getAttribute("for")).toBe(bar.id);
      view.dispose();
    });
  });

  test("a circle says the same", () => {
    const view = show(() => {
      Progress({ label: "Lessons", shape: "circle", value: 9, max: 12, format: (n, all) => `${n} of ${all}` });
      Progress({ label: "Saving", shape: "circle", labelHidden: true });
    });
    const [one, two] = view.all("[role=progressbar]");
    expect([one?.getAttribute("aria-valuenow"), one?.getAttribute("aria-valuemax"), one?.getAttribute("aria-valuetext")]).toEqual(["9", "12", "9 of 12"]);
    expect(two?.hasAttribute("aria-valuenow")).toBe(false);
    expectAccessible(view);
    view.dispose();
  });
});

describe("Chip", () => {
  test("removing one moves the focus to the next, and at the end to the one before", () => {
    const state = $({ on: ["a", "b", "c"] }, "on");
    expectNoLeaks(() => {
      const view = show(() => {
        ul(() => {
          Each(() => state.on, (name) => void li(() => void Chip({ label: name, onremove: () => (state.on = state.on.filter((n) => n !== name)) })));
        });
        Chip({ label: "elsewhere", onremove: () => {} });
      });
      expectAccessible(view);
      const remove = (name: string): string | null | undefined => {
        const button = view.all("button").find((b) => b.getAttribute("aria-label") === `Remove ${name}`)!;
        button.focus();
        fire.click(button);
        return document.activeElement?.getAttribute("aria-label");
      };
      expect([remove("b"), remove("c")]).toEqual(["Remove c", "Remove a"]);
      // The last one: nothing in this list is left to go to
      expect(remove("a")).not.toBe("Remove elsewhere");
      view.dispose();
    });
  });

  test("without onremove it is only words", () => {
    const view = show(() => Chip({ label: "Paid", color: "success" }));
    expect([view.all("button").length, view.text()]).toEqual([0, "Paid"]);
    view.dispose();
  });
});

describe("Badge", () => {
  test("shows a number, and says what it counts", () => {
    const count = $(Mut(3));
    expectNoLeaks(() => {
      const view = show(() => Badge({ count, label: (n) => `${n} unread` }, () => Button({ label: "Inbox", onclick: () => {} })));
      expect([view.get(".fui-badge").textContent, view.get(".fui-badge").getAttribute("aria-hidden"), view.get(".fui-hidden").textContent]).toEqual(["3", "true", "3 unread"]);
      count.value = 120;
      expect([view.get(".fui-badge").textContent, view.get(".fui-hidden").textContent]).toEqual(["99+", "120 unread"]);
      expectAccessible(view);
      count.value = 0;
      expect(view.text()).toBe("Inbox");
      view.dispose();
    });
  });

  test("a dot has no number, and still a label", () => {
    const view = show(() => Badge({ count: 1, dot: true, label: () => "online" }, () => Avatar({ name: "Ada" })));
    expect([view.get(".fui-badge").textContent, view.get(".fui-hidden").textContent]).toEqual(["", "online"]);
    view.dispose();
    // @ts-expect-error a number alone says nothing
    const unnamed: BadgeProps = { count: 1 };
    expect(unnamed.label).toBeUndefined();
  });
});

describe("Avatar", () => {
  test("letters stand for the name", () => {
    const view = show(() => {
      for (const name of ["Ada King Lovelace", "grace", "Élodie  Œuvre", "李 小龍"]) Avatar({ name });
    });
    expect(view.all("[role=img]").map((el) => [el.textContent, el.getAttribute("aria-label")])).toEqual([["AL", "Ada King Lovelace"], ["G", "grace"], ["ÉŒ", "Élodie  Œuvre"], ["李小", "李 小龍"]]);
    expectAccessible(view);
    view.dispose();
  });

  test("a picture that doesn't load gives way to the letters", () => {
    expectNoLeaks(() => {
      const view = show(() => Avatar({ name: "Ada Lovelace", src: "data:," }));
      const picture = view.get("img");
      expect(picture.alt).toBe("Ada Lovelace");
      picture.dispatchEvent(new Event("error"));
      expect([view.all("img").length, view.text()]).toEqual([0, "AL"]);
      view.dispose();
    });
  });

  test("next to the name it says nothing", () => {
    const view = show(() => {
      Avatar({ name: "Ada", decorative: true });
      Avatar({ name: "Ada", decorative: true, src: "data:," });
    });
    expect([view.get(".fui-avatar-letters").getAttribute("aria-hidden"), view.get("img").alt]).toEqual(["true", ""]);
    view.dispose();
  });
});

describe("Breadcrumbs", () => {
  test("links to the pages above, and names this one", () => {
    const view = show(() => Breadcrumbs({ pages: [{ label: "Shop", href: "/" }, { label: "Lamps", href: "/lamps" }], current: "Oak lamp" }));
    expect(view.all("a").map((el) => [el.textContent, el.getAttribute("href")])).toEqual([["Shop", "/"], ["Lamps", "/lamps"]]);
    expect([view.get("[aria-current=page]").textContent, view.get("nav").getAttribute("aria-label")]).toEqual(["Oak lamp", "Breadcrumbs"]);
    expectAccessible(view);
    view.dispose();
  });
});

describe("Pagination", () => {
  const words = (view: ReturnType<typeof render>): string => view.all("li").map((el) => el.textContent).join(" ");

  test("shows the ends and what is around the page, always as many", () => {
    const page = $(Mut(1));
    expectNoLeaks(() => {
      const view = show(() => Pagination({ page, pages: 12 }));
      const seen = [1, 4, 5, 8, 9, 12].map((n) => ((page.value = n), words(view)));
      expect(seen).toEqual([
        "Previous 1 2 3 4 5 … 12 Next",
        "Previous 1 2 3 4 5 … 12 Next",
        "Previous 1 … 4 5 6 … 12 Next",
        "Previous 1 … 7 8 9 … 12 Next",
        "Previous 1 … 8 9 10 11 12 Next",
        "Previous 1 … 8 9 10 11 12 Next",
      ]);
      expect(view.all("[aria-current=page]").map((el) => el.getAttribute("aria-label"))).toEqual(["Page 12"]);
      expectAccessible(view);
      view.dispose();
    });
  });

  test("writes the signal, and stops at the ends without losing the focus", () => {
    const page = $(Mut(2));
    const pages = $(Mut(3));
    const view = show(() => Pagination({ page, pages }));
    const [back, , , three, on] = view.all("button");
    back!.focus();
    fire.click(back!);
    fire.click(back!);
    expect([page.value, back!.getAttribute("aria-disabled"), document.activeElement === back]).toEqual([1, "true", true]);
    fire.click(three!);
    expect([page.value, on!.getAttribute("aria-disabled")]).toEqual([3, "true"]);
    fire.click(on!);
    expect(page.value).toBe(3);
    pages.value = 4;
    fire.click(on!);
    expect([page.value, words(view)]).toEqual([4, "Previous 1 2 3 4 Next"]);
    view.dispose();
  });
});

test("names are required", () => {
  // @ts-expect-error no label
  const unnamed: ProgressProps = { value: 3 };
  expect(unnamed.value).toBe(3);
});
