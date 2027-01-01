import { div, input, label, span, textarea, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";
import type { KeyboardProps } from "./types";

/** What {@link TextField} takes. */
export interface TextFieldProps extends MessageProps, KeyboardProps {
  /** What to type here. It stays visible, and is the field's name for screen readers. */
  readonly label: string;
  /** The text. The field shows it, and writes what is typed to it. */
  readonly value: WritableSignal<string>;
  /** What kind of text it is, which decides the keyboard on a phone. Default `"text"`. */
  readonly type?: "text" | "email" | "password" | "search" | "tel" | "url";
  /** Several lines: how many rows to show. */
  readonly rows?: number;
  /** An example of what to type. It goes away while typing, so don't put instructions here. */
  readonly placeholder?: string;
  /** What the browser can fill in, for fields about the user: `"email"`, `"name"`, `"current-password"`. */
  readonly autocomplete?: AutoFill;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether it has to be filled in. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be used now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * A field for text, with its label, help and error.
 *
 * @param props - its label, the signal that holds the text, and what it says below
 * @returns the element around the label and the field
 *
 * @example
 * ```ts
 * const email = $(Mut(""));
 * TextField({ label: "Email", type: "email", autocomplete: "email", value: email });
 * ```
 */
export function TextField(props: TextFieldProps): HTMLDivElement {
  const { value, type = "text", rows, placeholder, autocomplete, inputMode, enterKeyHint, name, required = false, disabled = false } = props;
  const id = newId("field");
  const shared = {
    id,
    class: "fui-input",
    value,
    required,
    disabled,
    ariaInvalid: invalid(props),
    ariaDescribedBy: describedBy(id, props),
    ...(name === undefined ? {} : { name }),
    ...(placeholder === undefined ? {} : { placeholder }),
    ...(autocomplete === undefined ? {} : { autocomplete }),
    ...(inputMode === undefined ? {} : { inputMode }),
    ...(enterKeyHint === undefined ? {} : { enterKeyHint }),
  };
  return div({ class: "fui-field" }, () => {
    label({ class: "fui-label", htmlFor: id }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    if (rows === undefined) input({ ...shared, type, oninput: (e) => (value.value = e.currentTarget.value) });
    else textarea({ ...shared, rows, oninput: (e) => (value.value = e.currentTarget.value) });
    Messages(id, props);
  });
}
