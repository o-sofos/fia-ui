import { describe, expect, test } from "bun:test";
import { $, Mut, form, main } from "@fia/core";
import { expectAccessible, expectNoLeaks, fire, render } from "@fia/core/testing";
import { Button, type ButtonProps } from "./mod";

const show = (props: ButtonProps) => render(() => main(() => void Button(props)));

describe("Button", () => {
  test("is a plain button named by its label, and runs onclick", () => {
    let presses = 0;
    const view = show({ label: "Save", onclick: () => presses++ });
    const el = view.get("button");
    expect(el.getAttribute("type")).toBe("button");
    expect(view.text()).toBe("Save");
    fire.click(el);
    expect(presses).toBe(1);
    expect(el.hasAttribute("aria-busy")).toBe(false);
    expect(el.hasAttribute("aria-disabled")).toBe(false);
    expectAccessible(view);
    view.dispose();
  });

  test("has a class for each choice", () => {
    const view = show({ label: "Delete", variant: "outlined", color: "error", size: "small", fullWidth: true, onclick: () => {} });
    const { classList } = view.get("button");
    for (const name of ["fui-button-outlined", "fui-error", "fui-button-small", "fui-button-wide"]) expect(classList.contains(name)).toBe(true);
    view.dispose();
  });

  test("follows a label and disabled that change, without leaking", () => {
    const label = $(Mut("Save"));
    const disabled = $(Mut(false));
    let presses = 0;
    expectNoLeaks(() => {
      const view = show({ label, disabled, onclick: () => presses++ });
      label.value = "Saved";
      disabled.value = true;
      expect(view.text()).toBe("Saved");
      expect(view.get("button").hasAttribute("disabled")).toBe(true);
      fire.click(view.get("button"));
      expect(presses).toBe(0);
      view.dispose();
    });
  });

  test("while loading it says so, ignores presses and can keep the focus", () => {
    const loading = $(Mut(true));
    let presses = 0;
    const view = show({ label: "Save", loading, onclick: () => presses++ });
    const el = view.get("button");
    // Some screen readers skip what is busy
    expect(el.hasAttribute("aria-busy")).toBe(false);
    expect([el.getAttribute("aria-disabled"), view.get("[role=status]").textContent, el.contains(view.get("[role=status]"))]).toEqual(["true", "Loading", false]);
    expect(el.getAttribute("aria-disabled")).toBe("true");
    expect(el.hasAttribute("disabled")).toBe(false);
    expect(view.all(".fui-spinner")).toHaveLength(1);
    fire.click(el);
    expect(presses).toBe(0);
    expectAccessible(view);

    loading.value = false;
    expect(view.all(".fui-spinner")).toHaveLength(0);
    fire.click(el);
    expect(presses).toBe(1);
    view.dispose();
  });

  test("a submit button that is loading doesn't send the form", () => {
    const loading = $(Mut(true));
    let kept = false;
    const view = render(() =>
      main(() => {
        form({ onsubmit: (e) => e.preventDefault(), onclick: (e) => (kept = e.defaultPrevented) }, () => {
          Button({ label: "Send", type: "submit", loading });
        });
      }),
    );
    fire.click(view.get("button"));
    expect(kept).toBe(true);
    view.dispose();
  });

  test("needs a label", () => {
    // @ts-expect-error: a button without a name
    const props: ButtonProps = { onclick: () => {} };
    expect(props.label).toBeUndefined();
  });
});
