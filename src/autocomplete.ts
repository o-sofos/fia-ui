import { $, Each, Mut, Show, batch, div, input, label, onCleanup, p, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { closeOutside, float } from "./floating";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";
import type { KeyboardProps, Option } from "./types";

/** What {@link Autocomplete} takes. */
export interface AutocompleteProps<T extends string> extends MessageProps, KeyboardProps {
  /** What to choose. It is the field's name for screen readers. */
  readonly label: string;
  /** The value of the chosen option, or `undefined` while none is. */
  readonly value: WritableSignal<T | undefined>;
  /** What there is to choose from. With a function or a signal, as in `Each`, the list follows what it reads. */
  readonly options: readonly Option<T>[] | (() => readonly Option<T>[]);
  /** What the list says when nothing matches. Default `"No matches"`. */
  readonly empty?: string;
  /** What screen readers say when the field is left and its text was no option, so that it goes. Default ``(text) => `${text} is not an option` ``. */
  readonly goneLabel?: (text: string) => string;
  /** An example of what to type. It goes away while typing, so don't put instructions here. */
  readonly placeholder?: string;
  /** Its name in a form that is sent, which gets the value and not the label. */
  readonly name?: string;
  /** Whether something has to be chosen. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be used now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/** To compare: "évora" and "Evora" are the same */
const plain = (text: string): string => text.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();

/**
 * A field that finds an option while you type, for lists that are too long for
 * a `Select`. Only an option can be chosen: other text goes when the field is left.
 *
 * @param props - its label, the signal that holds the choice, and the options
 * @returns the element around the label and the field
 *
 * @example
 * ```ts
 * const city = $(Mut<"ath" | "lis" | undefined>(undefined));
 * Autocomplete({ label: "City", value: city, options: [{ value: "ath", label: "Athens" }, { value: "lis", label: "Lisbon" }] });
 * ```
 */
export function Autocomplete<T extends string>(props: AutocompleteProps<T>): HTMLDivElement;
export function Autocomplete(props: AutocompleteProps<string>): HTMLDivElement {
  const { value, options, empty = "No matches", goneLabel = (gone) => `${gone} is not an option`, placeholder, name, required = false, disabled = false, inputMode, enterKeyHint } = props;
  const id = newId("field");
  const open = $(Mut(false));
  /** What is being typed, until an option is chosen or the field is left */
  const typed = $(Mut<string | undefined>(undefined));
  /** The value of the option the arrow keys are at */
  const at = $(Mut<string | undefined>(undefined));

  /** The text that went when the field was left */
  const gone = $(Mut(""));

  const all = (): readonly Option<string>[] => (typeof options === "function" ? options() : options);
  const text = $(() => {
    const chosen = value.value;
    return typed.value ?? all().find((o) => o.value === chosen)?.label ?? "";
  });
  const found = $(() => {
    const wanted = plain(typed.value ?? "");
    return wanted === "" ? [...all()] : all().filter((o) => plain(o.label).includes(wanted));
  });
  const none = $(() => open.value && found.value.length === 0);

  const lines = new Map<string, HTMLElement>();
  const go = (to: string | undefined): void => {
    at.value = to;
    if (to !== undefined) lines.get(to)?.scrollIntoView({ block: "nearest" });
  };
  const close = (): void => {
    open.value = false;
    at.value = undefined;
  };
  const choose = (option: Option<string>): void => {
    if (option.disabled) return;
    batch(() => {
      value.value = option.value;
      typed.value = undefined;
    });
    close();
  };
  /** The field is left: a whole label is a choice, and other text goes */
  const settle = (): void => {
    const now = typed.peek();
    if (now !== undefined) {
      const same = plain(now) === "" ? undefined : all().find((o) => !o.disabled && plain(o.label) === plain(now));
      if (same) choose(same);
      else {
        typed.value = undefined;
        gone.value = now.trim();
      }
    }
    close();
  };

  return div({ class: "fui-field" }, (host) => {
    label({ class: "fui-label", htmlFor: id }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    const field = input({
      id,
      type: "text",
      role: "combobox",
      class: "fui-input fui-combo",
      autocomplete: "off",
      value: text,
      required,
      disabled,
      ariaAutoComplete: "list",
      ariaExpanded: open,
      ariaControls: `${id}-list`,
      ariaActiveDescendant: $(() => (at.value === undefined ? undefined : idOf(at.value))),
      ariaInvalid: invalid(props),
      ariaDescribedBy: describedBy(id, props),
      ...(placeholder === undefined ? {} : { placeholder }),
      ...(inputMode === undefined ? {} : { inputMode }),
      ...(enterKeyHint === undefined ? {} : { enterKeyHint }),
      oninput: (e) => {
        const now = e.currentTarget.value;
        batch(() => {
          typed.value = now;
          gone.value = "";
          if (now === "") value.value = undefined;
          open.value = true;
        });
        // Enter takes the first match
        go(now === "" ? undefined : found.value.find((o) => !o.disabled)?.value);
      },
      onclick: () => (open.value = true),
      onkeydown: (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const was = open.peek();
          open.value = true;
          const can = found.value.filter((o) => !o.disabled);
          const now = can.findIndex((o) => o.value === (was ? at.peek() : value.peek()));
          const by = e.key === "ArrowDown" ? 1 : -1;
          // It opens at what is chosen, and goes round at both ends
          const to = !was && now !== -1 ? now : now === -1 ? (by === 1 ? 0 : can.length - 1) : (now + by + can.length) % can.length;
          go(can[to]?.value);
        } else if (e.key === "Enter") {
          const option = found.value.find((o) => o.value === at.peek());
          if (open.peek() && option) {
            // Not also the form it may be in
            e.preventDefault();
            choose(option);
          } else settle();
        } else if (e.key === "Escape" && open.peek()) {
          // Only the list: not also the dialog it may be in
          e.preventDefault();
          close();
        }
      },
      onfocusout: (e) => {
        // Another window: they come back to what they were typing
        if (document.activeElement !== e.currentTarget) settle();
      },
    });
    if (name !== undefined) input({ type: "hidden", name, disabled, value: $(() => value.value ?? "") });

    const box = div({
      id: `${id}-list`,
      role: "listbox",
      ariaLabel: props.label,
      class: "fui-floating fui-list-box",
      popover: "manual",
      hidden: $(() => !open.value),
      // A press in the list leaves the focus in the field
      onmousedown: (e) => e.preventDefault(),
    }, () => {
      Each(found, (option) => {
        const line = div({
          id: idOf(option.value),
          role: "option",
          class: { "fui-option": true, "fui-option-at": $(() => at.value === option.value) },
          ariaSelected: $(() => (value.value === option.value ? "true" : "false")),
          ariaDisabled: option.disabled ? "true" : "false",
          textContent: option.label,
          onclick: () => choose(option),
        });
        lines.set(option.value, line);
        onCleanup(() => lines.delete(option.value));
      });
      // A list without any line would be announced as an empty one. The arrow keys pass this by: it is none of the options.
      Show(none, () => div({ role: "option", class: "fui-list-empty", ariaSelected: "false", ariaDisabled: "true", textContent: empty }));
    });
    // The list says it to those who see it. This is always on the page, so screen readers say it too.
    p({ class: "fui-hidden", role: "status", textContent: $(() => (none.value ? empty : gone.value === "" ? "" : goneLabel(gone.value))) });
    Messages(id, props);

    float({ anchor: field, box, open, wide: true, most: 320 });
    closeOutside(host, open, close);
  });

  /** An id for an option: its value can have spaces, which an id can't */
  function idOf(option: string): string {
    return `${id}-option-${encodeURIComponent(option)}`;
  }
}
