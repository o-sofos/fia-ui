import { $, $e, Mut, button, div, input, label, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { Icon } from "./icon";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";

/** What {@link NumberField} takes. */
export interface NumberFieldProps extends MessageProps {
  /** What to count or measure, with its unit: "Weight in kg". It is the field's name for screen readers. */
  readonly label: string;
  /** The number, or `undefined` while the field is empty. It holds what is typed, also when that is out of range. */
  readonly value: WritableSignal<number | undefined>;
  /** The lowest the buttons and the arrow keys go to. */
  readonly min?: number;
  /** The highest the buttons and the arrow keys go to. */
  readonly max?: number;
  /** How far one press goes, counted from `min`. Default 1. */
  readonly step?: number;
  /** What the + button is called. Default: "Increase" and the label. */
  readonly increaseLabel?: string;
  /** What the − button is called. Default: "Decrease" and the label. */
  readonly decreaseLabel?: string;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether it has to be filled in. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/** How many digits it has after the point */
const digits = (n: number): number => {
  const [, after = ""] = String(n).split(".");
  const [, small] = String(n).split("e-");
  return small === undefined ? after.length : Number(small) + (after.split("e")[0]?.length ?? 0);
};
/** A little room for 0.1 + 0.2, which isn't 0.3 */
const NEAR = 1e-9;

/**
 * An exact number: type it, or go up and down with the buttons or the arrow
 * keys. When about right is good enough, use a `Slider`; for a code or a phone
 * number, which nobody counts with, a `TextField`.
 *
 * It doesn't change what someone typed. When that is out of range, say so in `error`.
 *
 * @param props - its label, the signal that holds the number, and the range
 * @returns the element around the label and the field
 *
 * @example
 * ```ts
 * const guests = $(Mut<number | undefined>(2));
 * NumberField({ label: "Guests", value: guests, min: 1, max: 8 });
 * ```
 */
export function NumberField(props: NumberFieldProps): HTMLDivElement {
  const { value, min, max, step = 1, increaseLabel = `Increase ${props.label}`, decreaseLabel = `Decrease ${props.label}`, name, required = false, disabled = false } = props;
  const id = newId("field");
  const from = min ?? 0;
  const places = Math.max(digits(step), digits(from));
  /** The highest the steps get to, which may be below `max` */
  const top = max === undefined ? Infinity : Number((from + Math.floor((max - from) / step + NEAR) * step).toFixed(places));
  /** What a press came to: the button that was pressed doesn't say it */
  const went = $(Mut(""));

  const next = (by: 1 | -1, at: number | undefined): number | undefined => {
    const steps = ((at ?? 0) - from) / step;
    const to = Number((from + (by === 1 ? Math.floor(steps + NEAR) + 1 : Math.ceil(steps - NEAR) - 1) * step).toFixed(places));
    const kept = Math.max(Math.min(to, top), min ?? -Infinity);
    // Never the other way: not down to the highest with a press on +
    return at === undefined || (by === 1 ? kept > at : kept < at) ? kept : undefined;
  };

  /** Not `disabled` at the ends, which would drop the focus of someone who just pressed it. Out of the order of Tab: the arrow keys do the same in the field. */
  const press = (by: 1 | -1, text: string): void => {
    button({
      type: "button",
      class: "fui-number-step",
      tabIndex: -1,
      ariaLabel: text,
      ariaControls: id,
      disabled,
      ariaDisabled: $(() => (next(by, value.value) === undefined ? "true" : undefined)),
      onclick: () => {
        const to = next(by, value.peek());
        if (to === undefined) return;
        value.value = to;
        went.value = String(to);
      },
    }, () => {
      Icon(by === 1 ? "M12 5v14M5 12h14" : "M5 12h14");
    });
  };

  return div({ class: "fui-field" }, () => {
    label({ class: "fui-label", htmlFor: id }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    div({ class: "fui-number" }, () => {
      press(-1, decreaseLabel);
      const field = input({
        type: "number",
        id,
        class: "fui-input fui-number-input",
        step,
        required,
        disabled,
        ariaInvalid: invalid(props),
        ariaDescribedBy: describedBy(id, props),
        ...(min === undefined ? {} : { min }),
        ...(max === undefined ? {} : { max }),
        ...(name === undefined ? {} : { name }),
        // The keyboard with digits alone has no minus on some phones
        ...(from < 0 || min === undefined ? {} : { inputMode: places === 0 ? ("numeric" as const) : ("decimal" as const) }),
        oninput: (e) => {
          const typed = e.currentTarget.valueAsNumber;
          value.value = Number.isNaN(typed) ? undefined : typed;
          went.value = "";
        },
        // Chrome counts with the wheel while the field has the focus: who scrolls on would change the number, and not see it
        onwheel: (e) => {
          const wheeled = e.currentTarget;
          wheeled.readOnly = true;
          setTimeout(() => (wheeled.readOnly = false));
        },
      });
      // Only when it is another number: "1.0" on the way to "1.05" stays as it is typed
      $e(() => {
        const now = value.value;
        const shown = field.valueAsNumber;
        if (now === undefined ? !Number.isNaN(shown) : shown !== now) field.value = now === undefined ? "" : String(now);
      });
      press(1, increaseLabel);
    });
    span({ class: "fui-hidden", role: "status", textContent: went });
    Messages(id, props);
  });
}
