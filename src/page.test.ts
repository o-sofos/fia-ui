import { afterEach, describe, expect, jest, test } from "bun:test";
import { $, Each, Mut, Show, button, main, p } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { AppBar, Divider, Link, List, ListItem, Skeleton, Stepper, ToggleButton, ToggleGroup, type LinkProps, type ListItemProps, type NumberFieldProps, type SkeletonProps, type StepperProps, type ToggleButtonProps } from "./mod";

const show = (ui: () => unknown) => render(() => main(() => void ui()));
type View = ReturnType<typeof render>;
const named = (view: View, name: string): HTMLButtonElement => view.all("button").find((el) => (el.getAttribute("aria-label") ?? el.textContent) === name)!;

describe("ToggleButton", () => {
  test("turns on and off, and keeps its name", () => {
    const pressed = $(Mut(false));
    expectNoLeaks(() => {
      const view = show(() => ToggleButton({ label: "Bold", pressed }));
      const el = view.get("button");
      expect([el.getAttribute("aria-pressed"), el.type]).toEqual(["false", "button"]);
      fire.click(el);
      expect([pressed.value, el.getAttribute("aria-pressed"), el.textContent]).toEqual([true, "true", "Bold"]);
      expectAccessible(view);
      pressed.value = false;
      expect(el.getAttribute("aria-pressed")).toBe("false");
      view.dispose();
    });
  });
});

describe("ToggleGroup", () => {
  test("is a group of radio buttons", () => {
    const value = $(Mut<"list" | "map" | "both">("list"));
    expectNoLeaks(() => {
      const view = show(() => ToggleGroup({ label: "Show as", labelHidden: true, value, options: [{ value: "list", label: "List" }, { value: "map", label: "Map", icon: () => {} }, { value: "both", label: "Both", disabled: true }] }));
      const radios = view.all("input");
      expect(radios.map((el) => [el.type, el.checked, el.disabled, el.labels?.[0]?.textContent])).toEqual([["radio", true, false, "List"], ["radio", false, false, "Map"], ["radio", false, true, "Both"]]);
      expect([new Set(radios.map((el) => el.name)).size, view.get("legend").textContent]).toEqual([1, "Show as"]);
      fire.click(radios[1]!);
      expect(value.value).toBe("map");
      value.value = "list";
      expect(radios[0]!.checked).toBe(true);
      expectAccessible(view);
      view.dispose();
    });
  });
});

describe("List", () => {
  test("items are to read, to follow or to press, and what is at the end is beside them", () => {
    const state = $({ all: ["a", "b"] }, "all");
    const here = $(Mut(false));
    const did: string[] = [];
    expectNoLeaks(() => {
      const view = show(() => List({ label: "Things" }, () => {
        ListItem({ label: "Words", text: "More words" });
        ListItem({ label: "Inbox", href: "/inbox", current: here });
        Each(() => state.all, (name) => void ListItem({ label: name, onclick: () => did.push(name), end: () => button("Remove", { ariaLabel: `Remove ${name}`, onclick: () => (state.all = state.all.filter((n) => n !== name)) }) }));
      }));
      expect([view.get("ul").getAttribute("aria-label"), view.all("ul > li").length]).toEqual(["Things", 4]);
      expect([view.get("a").getAttribute("href"), view.get("a").hasAttribute("aria-current")]).toEqual(["/inbox", false]);
      here.value = true;
      expect(view.get("a").getAttribute("aria-current")).toBe("page");
      fire.click(named(view, "b"));
      expect(did).toEqual(["b"]);
      fire.click(named(view, "Remove a"));
      expect([did, view.all("li").length]).toEqual([["b"], 3]);
      expect(view.all("button button, a button").length).toBe(0);
      expectAccessible(view);
      view.dispose();
    });
  });
});

describe("Divider", () => {
  test("is a line, or a word that can be read", () => {
    const view = show(() => {
      Divider();
      Divider({ vertical: true });
      Divider({ label: "or" });
    });
    expect(view.all("hr").map((el) => el.getAttribute("aria-orientation"))).toEqual([null, "vertical"]);
    expect([view.text(), view.all("[role=separator]").length]).toEqual(["or", 0]);
    expectAccessible(view);
    view.dispose();
  });
});

describe("Skeleton", () => {
  afterEach(() => void jest.useRealTimers());

  test("says what is loading once it takes a while, and nothing when it is quick", () => {
    jest.useFakeTimers();
    const loading = $(Mut(true));
    expectNoLeaks(() => {
      const view = show(() => Show(loading, () => Skeleton({ label: "Loading your trips", shape: "list", count: 2 })));
      const region = view.get("[role=status]");
      expect([region.textContent, view.get(".fui-bones").getAttribute("aria-hidden"), view.all(".fui-bones-row").length]).toEqual(["", "true", 2]);
      jest.advanceTimersByTime(600);
      expect(region.textContent).toBe("Loading your trips");
      expectAccessible(view);
      loading.value = false;
      expect(view.text()).toBe("");
      loading.value = true;
      loading.value = false;
      jest.advanceTimersByTime(600);
      expect(jest.getTimerCount()).toBe(0);
      view.dispose();
    });
  });

  test("draws every shape", () => {
    const seen = (["text", "card", "picture"] as const).map((shape) => {
      const view = show(() => Skeleton({ label: "Loading", shape }));
      const bones = view.all(".fui-bone").length;
      view.dispose();
      return bones;
    });
    expect(seen).toEqual([3, 5, 1]);
  });
});

describe("Link", () => {
  test("says when it opens a new tab", () => {
    const view = show(() => {
      Link({ label: "Prices", href: "/prices" });
      Link({ label: "Terms", href: "/terms", newTab: true, variant: "outlined" });
    });
    expect(view.all("a").map((el) => [el.textContent, el.getAttribute("target"), el.getAttribute("rel")])).toEqual([["Prices", null, null], ["Terms (opens in a new tab)", "_blank", "noopener"]]);
    expectAccessible(view);
    view.dispose();
  });
});

describe("Stepper", () => {
  const steps = [{ label: "Delivery" }, { label: "Payment" }, { label: "Check", text: "Before you pay" }];

  test("says where people are, and what is done", () => {
    const step = $(Mut(1));
    expectNoLeaks(() => {
      const view = show(() => Stepper({ label: "Your order", step, steps }));
      const now = (): unknown[] => [view.get("[role=status]").textContent, view.all("[aria-current=step] .fui-step-label").map((el) => el.textContent), view.all(".fui-step-words").map((el) => el.textContent)];
      expect(now()).toEqual(["Step 1 of 3: Delivery", ["Delivery"], ["Delivery", "Payment", "CheckBefore you pay"]]);
      expect(view.all("button").length).toBe(0);
      step.value = 3;
      expect(now()).toEqual(["Step 3 of 3: Check", ["Check"], ["Done: Delivery", "Done: Payment", "CheckBefore you pay"]]);
      expectAccessible(view);
      step.value = 4;
      expect([now()[0], now()[1]]).toEqual(["", []]);
      view.dispose();
    });
  });

  test("goes back to what is done only, and keeps the focus", () => {
    const step = $(Mut(2));
    const view = show(() => Stepper({ label: "Your order", step, steps, onback: (to) => (step.value = to) }));
    const [one, two, three] = view.all("button");
    expect(view.all("button").map((el) => el.getAttribute("aria-disabled"))).toEqual([null, "true", "true"]);
    fire.click(three!);
    fire.click(two!);
    expect(step.value).toBe(2);
    one!.focus();
    fire.click(one!);
    expect([step.value, document.activeElement === one, one!.getAttribute("aria-current")]).toEqual([1, true, "step"]);
    expectAccessible(view);
    view.dispose();
  });
});

describe("AppBar", () => {
  test("has the pages in the bar, and in a menu that closes when one is chosen", async () => {
    const shop = $(Mut(true));
    const view = render(() => {
      AppBar({ title: "Lamps", href: "/", sticky: true, actions: () => button("Cart"), links: [{ label: "Shop", href: "#shop", current: shop }, { label: "Repairs", href: "#repairs" }] });
      main(() => void p("Hello"));
    });
    await Bun.sleep(0);
    expect(view.all("nav").map((el) => [el.getAttribute("aria-label"), el.textContent])).toEqual([["Main", "ShopRepairs"], ["Main", "ShopRepairs"]]);
    expect(view.all("[aria-current=page]").map((el) => el.textContent)).toEqual(["Shop", "Shop"]);
    const opener = named(view, "Menu");
    fire.click(opener);
    expect([view.get("dialog").open, opener.getAttribute("aria-expanded")]).toEqual([true, "true"]);
    fire.click(view.all("dialog a")[1]!);
    expect([view.get("dialog").open, opener.getAttribute("aria-expanded")]).toEqual([false, "false"]);
    view.dispose();
  });

  test("without pages there is no menu", () => {
    const view = render(() => void AppBar({ title: "Lamps" }));
    expect([view.all("button, nav, a, dialog").length, view.text()]).toEqual([0, "Lamps"]);
    view.dispose();
  });
});

test("names are required", () => {
  // @ts-expect-error no label
  const a: NumberFieldProps = { value: $(Mut<number | undefined>(1)) };
  // @ts-expect-error no label
  const b: ToggleButtonProps = { pressed: $(Mut(false)) };
  // @ts-expect-error no label
  const c: SkeletonProps = { shape: "text" };
  // @ts-expect-error no label
  const d: LinkProps = { href: "/" };
  // @ts-expect-error no label
  const e: StepperProps = { step: 1, steps: [] };
  // @ts-expect-error a link and a button at once
  const f: ListItemProps = { label: "x", href: "/", onclick: () => {} };
  expect([a, b, c, d, e, f].length).toBe(6);
});
