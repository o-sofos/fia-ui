import { describe, expect, test } from "bun:test";
import { style } from "@fia/core";
import { render } from "@fia/core/testing";
import { Styles } from "./mod";

const color = (): string => getComputedStyle(document.documentElement).getPropertyValue("--fui-primary").trim();

describe("Styles", () => {
  test("has a color of its own", () => {
    const view = render(() => Styles());
    expect(color()).not.toBe("");
    view.dispose();
  });

  // head() puts Styles() after a CSS file the app imports, so its order can't decide
  test("the app's colors win, before Styles() and after it", () => {
    const own = () => style(":root { --fui-primary: teal; }");
    const before = render(() => { own(); Styles(); });
    expect(color()).toBe("teal");
    before.dispose();
    const after = render(() => { Styles(); own(); });
    expect(color()).toBe("teal");
    after.dispose();
  });
});
