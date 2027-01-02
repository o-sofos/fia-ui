import { $, div, fieldset, input, label, legend, span, type MaybeSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";
import type { Option } from "./types";

/** What {@link CheckboxGroup} takes. */
export interface CheckboxGroupProps<T extends string> extends MessageProps {
  /** What to choose. Screen readers say it before the options. */
  readonly label: string;
  /** Reads the values of the checked options, as in `Each`: `() => form.days`. */
  readonly value: () => readonly T[];
  /** Keeps them after a change: `(days) => (form.days = days)`. */
  readonly onchange: (value: T[]) => void;
  /** What there is to choose from. */
  readonly options: readonly Option<T>[];
  /** Next to each other instead of below. */
  readonly row?: boolean;
  /** Its name in a form that is sent: one entry for each checked option. */
  readonly name?: string;
  /** Whether none of it can be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * Any number of choices from a few options, all in view. For exactly one, use a
 * `RadioGroup`. When at least one is needed, say so in `helper`.
 *
 * @param props - its label, where the choices are kept, and the options
 * @returns the `<fieldset>` around the options
 *
 * @example
 * ```ts
 * const form = $({ days: [] as ("sat" | "sun")[] }, "days");
 * CheckboxGroup({
 *   label: "Days",
 *   value: () => form.days,
 *   onchange: (days) => (form.days = days),
 *   options: [{ value: "sat", label: "Saturday" }, { value: "sun", label: "Sunday" }],
 * });
 * ```
 */
export function CheckboxGroup<T extends string>(props: CheckboxGroupProps<T>): HTMLFieldSetElement;
export function CheckboxGroup(props: CheckboxGroupProps<string>): HTMLFieldSetElement {
  const { value, onchange, options, row = false, name, disabled = false } = props;
  const id = newId("group");
  const wrong = invalid(props);
  return fieldset({ class: "fui-group", disabled, ariaDescribedBy: describedBy(id, props) }, () => {
    legend({ class: "fui-label", textContent: props.label });
    div({ class: row ? "fui-options fui-options-row" : "fui-options" }, () => {
      for (const o of options) {
        const checked = $(() => value().includes(o.value));
        label({ class: "fui-choice" }, () => {
          input({
            type: "checkbox",
            class: "fui-check",
            value: o.value,
            disabled: o.disabled ?? false,
            // A group has no such thing: each box says it
            ariaInvalid: wrong,
            checked,
            ...(name === undefined ? {} : { name }),
            onchange: (e) => {
              const now = value();
              onchange(e.currentTarget.checked ? [...now, o.value] : now.filter((v) => v !== o.value));
              // The browser has changed the box already: show what the state says
              e.currentTarget.checked = checked.peek();
            },
          });
          span(o.label);
        });
      }
    });
    Messages(id, props);
  });
}
