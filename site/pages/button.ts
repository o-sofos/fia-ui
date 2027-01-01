import type { ButtonProps } from "@fia/ui";
import variants from "../demos/button/variants";
import click from "../demos/button/click";
import colors from "../demos/button/colors";
import sizes from "../demos/button/sizes";
import icons from "../demos/button/icons";
import loading from "../demos/button/loading";
import disabled from "../demos/button/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const BUTTON: ComponentPage = {
  slug: "button",
  name: "Button",
  intro: "Something to press that does something: save, send, delete.",
  sections: [
    { id: "variants", title: "Basic button", file: "button/variants", demo: variants, text: "Three variants, from the most to the least prominent. Use `contained` for the main action on a page, and `outlined` or `text` for the ones next to it." },
    { id: "click", title: "Handling clicks", file: "button/click", demo: click, text: "Pass what a press does as `onclick`. It works with the mouse, the keyboard and touch." },
    { id: "colors", title: "Color", file: "button/colors", demo: colors, text: "The color says what kind of action it is. Not everyone sees it, so let the label say it too." },
    { id: "sizes", title: "Sizes", file: "button/sizes", demo: sizes, text: "The smallest is still 32 pixels high, which is easy to hit with a finger." },
    { id: "icons", title: "With icons", file: "button/icons", demo: icons, text: "An icon goes before or after the label. It is decoration, so screen readers skip it." },
    { id: "loading", title: "Loading", file: "button/loading", demo: loading, text: "While `loading` is true, the button shows a spinner and ignores presses. It keeps the focus, so nobody using a keyboard loses their place. Screen readers say `loadingLabel`; say yourself how it went." },
    { id: "disabled", title: "Disabled", file: "button/disabled", demo: disabled, text: "For an action that isn't possible right now. Say why nearby: a disabled button can't explain itself." },
  ],
  props: {
    label: { type: "string | Signal<string>", required: true, text: "What the button says. It is also its name for screen readers." },
    onclick: { type: "(event: MouseEvent) => void", text: "What a press does. Not needed for a submit button in a form." },
    variant: { type: "\"contained\" | \"outlined\" | \"text\"", initial: "\"contained\"", text: "How much it stands out." },
    color: { type: "\"primary\" | \"neutral\" | \"success\" | \"warning\" | \"error\"", initial: "\"primary\"", text: "What kind of action it is." },
    size: { type: "\"small\" | \"medium\" | \"large\"", initial: "\"medium\"", text: "How big it is." },
    type: { type: "\"button\" | \"submit\" | \"reset\"", initial: "\"button\"", text: "What it does in a form." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be pressed." },
    loading: { type: "Signal<boolean>", text: "While true it shows a spinner and ignores presses, and keeps the focus." },
    loadingLabel: { type: "string", initial: "\"Loading\"", text: "What screen readers say when loading turns true." },
    startIcon: { type: "() => void", text: "Draws an icon before the label." },
    endIcon: { type: "() => void", text: "Draws an icon after the label." },
    fullWidth: { type: "boolean", initial: "false", text: "As wide as what it is in." },
  } satisfies PropsOf<ButtonProps>,
};
