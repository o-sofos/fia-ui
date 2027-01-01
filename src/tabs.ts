import { $, $e, button, div, type WritableSignal } from "@fia/core";
import { newId } from "./ids";

/** One of the tabs of {@link Tabs}. */
export interface Tab<T extends string> {
  /** What the signal holds while it is chosen. */
  readonly value: T;
  /** What the tab says. */
  readonly label: string;
  /** Draws what is below the tabs while it is chosen. */
  readonly content: () => void;
}

/** What {@link Tabs} takes. */
export interface TabsProps<T extends string> {
  /** What the tabs are about, for screen readers: "Account settings". */
  readonly label: string;
  /** The value of the chosen tab. */
  readonly value: WritableSignal<T>;
  /** The tabs, in order. */
  readonly tabs: readonly Tab<T>[];
}

/**
 * Parts of one page, one at a time. Tab goes to the chosen tab and on to what
 * it shows; the arrow keys, Home and End choose another. All of them stay on
 * the page, so what was typed in one is still there afterwards.
 *
 * @param props - a name, the signal that holds the choice, and the tabs
 * @returns the element around the tabs and their content
 *
 * @example
 * ```ts
 * const tab = $(Mut<"profile" | "security">("profile"));
 * Tabs({ label: "Account", value: tab, tabs: [
 *   { value: "profile", label: "Profile", content: () => p("Your name and photo.") },
 *   { value: "security", label: "Security", content: () => p("Your password.") },
 * ] });
 * ```
 */
export function Tabs<T extends string>(props: TabsProps<T>): HTMLDivElement;
export function Tabs(props: TabsProps<string>): HTMLDivElement {
  const { value, tabs } = props;
  const id = newId("tabs");
  const buttons: HTMLButtonElement[] = [];
  const panels: HTMLElement[] = [];

  const onkeydown = (e: KeyboardEvent & { readonly currentTarget: HTMLElement }): void => {
    const at = tabs.findIndex((t) => t.value === value.peek());
    const end = tabs.length - 1;
    let to: number;
    // Where text goes from right to left, so do the tabs
    const [on, back] = getComputedStyle(e.currentTarget).direction === "rtl" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    if (e.key === on) to = at === end ? 0 : at + 1;
    else if (e.key === back) to = at <= 0 ? end : at - 1;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = end;
    else return;
    const next = tabs[to];
    if (next === undefined) return;
    e.preventDefault();
    value.value = next.value;
    buttons[to]?.focus();
  };

  return div({ class: "fui-tabs" }, () => {
    div({ class: "fui-tablist", role: "tablist", ariaLabel: props.label, onkeydown }, () => {
      // Ids from the place and not the value, which can have spaces: an id can't
      tabs.forEach((tab, i) => {
        buttons.push(
          button({
            type: "button",
            role: "tab",
            id: `${id}-tab-${i}`,
            class: "fui-tab",
            textContent: tab.label,
            ariaSelected: $(() => (value.value === tab.value ? "true" : "false")),
            ariaControls: `${id}-panel-${i}`,
            tabIndex: $(() => (value.value === tab.value ? 0 : -1)),
            onclick: () => (value.value = tab.value),
          }),
        );
      });
    });
    tabs.forEach((tab, i) => {
      panels.push(div({ role: "tabpanel", id: `${id}-panel-${i}`, class: "fui-tabpanel", ariaLabelledBy: `${id}-tab-${i}`, tabIndex: 0, hidden: $(() => value.value !== tab.value) }, tab.content));
    });
    // Something in a tab may go to another one, such as a "Next" button. It is hidden then, and can't keep the focus.
    $e(() => {
      const chosen = value.value;
      const now = tabs.findIndex((t) => t.value === chosen);
      if (panels.some((panel, i) => i !== now && panel.contains(document.activeElement))) buttons[now]?.focus();
    });
  });
}
