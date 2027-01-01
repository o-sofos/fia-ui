import { div, input, label, span, type MaybeSignal, type Signal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";

/** How a {@link Checkbox} looks and what it does in a form. */
export interface CheckboxLook extends MessageProps {
  /** What is on or off. A click on it checks the box too. */
  readonly label: string;
  /** While true it shows a dash: some of what it stands for is checked, and some isn't. */
  readonly indeterminate?: Signal<boolean>;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether the form can't be sent without it. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/** Where a {@link Checkbox} keeps whether it is checked. */
export type CheckboxState =
  | {
      /** Whether it is checked. The box writes it. */
      readonly checked: WritableSignal<boolean>;
      readonly onchange?: undefined;
    }
  | {
      /** Whether it is checked, computed from something else. */
      readonly checked: Signal<boolean>;
      /** What a change does, when `checked` is computed: a box that checks all the others. */
      readonly onchange: (checked: boolean) => void;
    };

/** What {@link Checkbox} takes. */
export type CheckboxProps = CheckboxLook & CheckboxState;

/**
 * A box to check. For a setting that takes effect at once, use a `Switch`.
 *
 * @param props - its label and the signal that says whether it is checked
 * @returns the element around the box, its text and what it says below
 *
 * @example
 * ```ts
 * const agreed = $(Mut(false));
 * Checkbox({ label: "I agree to the terms", checked: agreed });
 * ```
 */
export function Checkbox(props: CheckboxProps): HTMLDivElement {
  const { indeterminate = false, name, required = false, disabled = false } = props;
  const id = newId("check");
  const change = (box: HTMLInputElement): void => {
    if (props.onchange === undefined) {
      props.checked.value = box.checked;
      return;
    }
    props.onchange(box.checked);
    // The browser has changed the box already: show what the state says
    box.checked = props.checked.peek();
  };
  return div({ class: "fui-choice-field" }, () => {
    label({ class: "fui-choice" }, () => {
      input({ type: "checkbox", id, class: "fui-check", ariaInvalid: invalid(props), ariaDescribedBy: describedBy(id, props), checked: props.checked, indeterminate, required, disabled, ...(name === undefined ? {} : { name }), onchange: (e) => change(e.currentTarget) });
      span(() => {
        span(props.label);
        if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
      });
    });
    Messages(id, props);
  });
}
