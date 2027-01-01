import { $, div, fieldset, input, label, legend, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";
import type { Option } from "./types";

/** What {@link RadioGroup} takes. */
export interface RadioGroupProps<T extends string> extends MessageProps {
  /** What to choose. Screen readers say it before the options. */
  readonly label: string;
  /** The value of the chosen option. */
  readonly value: WritableSignal<T>;
  /** What there is to choose from. */
  readonly options: readonly Option<T>[];
  /** Next to each other instead of below. */
  readonly row?: boolean;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether one has to be chosen. The label shows a star. */
  readonly required?: boolean;
  /** Whether none of it can be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * One choice from a few options, all in view. For many, use a `Select`.
 *
 * @param props - its label, the signal that holds the choice, and the options
 * @returns the `<fieldset>` around the options
 *
 * @example
 * ```ts
 * const plan = $(Mut<"free" | "team">("free"));
 * RadioGroup({ label: "Plan", value: plan, options: [{ value: "free", label: "Free" }, { value: "team", label: "Team" }] });
 * ```
 */
export function RadioGroup<T extends string>(props: RadioGroupProps<T>): HTMLFieldSetElement;
export function RadioGroup(props: RadioGroupProps<string>): HTMLFieldSetElement {
  const { value, options, row = false, name = newId("radio"), required = false, disabled = false } = props;
  const id = newId("group");
  return fieldset({ class: "fui-group", role: "radiogroup", disabled, ...(required ? { ariaRequired: "true" as const } : {}), ariaInvalid: invalid(props), ariaDescribedBy: describedBy(id, props) }, () => {
    legend({ class: "fui-label" }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    div({ class: row ? "fui-options fui-options-row" : "fui-options" }, () => {
      for (const o of options) {
        label({ class: "fui-choice" }, () => {
          input({ type: "radio", class: "fui-radio", name, value: o.value, required, disabled: o.disabled ?? false, checked: $(() => value.value === o.value), onchange: () => (value.value = o.value) });
          span(o.label);
        });
      }
    });
    Messages(id, props);
  });
}
