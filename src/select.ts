import { div, label, option, select, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";
import type { Option } from "./types";

/** What {@link Select} takes. */
export interface SelectProps<T extends string> extends MessageProps {
  /** What to choose. It is the field's name for screen readers. */
  readonly label: string;
  /** The value of the chosen option. */
  readonly value: WritableSignal<T>;
  /** What there is to choose from. */
  readonly options: readonly Option<T>[];
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether something has to be chosen. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be used now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * One choice from a list that opens. For up to about five options, a
 * `RadioGroup` shows them all at once.
 *
 * @param props - its label, the signal that holds the choice, and the options
 * @returns the element around the label and the field
 *
 * @example
 * ```ts
 * const size = $(Mut<"s" | "m">("m"));
 * Select({ label: "Size", value: size, options: [{ value: "s", label: "Small" }, { value: "m", label: "Medium" }] });
 * ```
 */
export function Select<T extends string>(props: SelectProps<T>): HTMLDivElement;
export function Select(props: SelectProps<string>): HTMLDivElement {
  const { value, options, name, required = false, disabled = false } = props;
  const id = newId("field");
  return div({ class: "fui-field" }, () => {
    label({ class: "fui-label", htmlFor: id }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    select(
      {
        id,
        class: "fui-input fui-select",
        ...(name === undefined ? {} : { name }),
        required,
        disabled,
        value,
        ariaInvalid: invalid(props),
        ariaDescribedBy: describedBy(id, props),
        onchange: (e) => {
          const chosen = options[e.currentTarget.selectedIndex];
          if (chosen) value.value = chosen.value;
        },
      },
      () => {
        for (const o of options) option(o.label, { value: o.value, disabled: o.disabled ?? false });
      },
    );
    Messages(id, props);
  });
}
