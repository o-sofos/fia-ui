import { $e, div, input, isSignal, label, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";

/** What {@link DateField} takes. */
export interface DateFieldProps extends MessageProps {
  /** Which day or time it is about. It is the field's name for screen readers. */
  readonly label: string;
  /** The date as `"2027-03-31"`, whatever the field shows. Empty while there is none, or while only a part of it is filled in. */
  readonly value: WritableSignal<string>;
  /** Whether it is a day, a time (`"14:30"`), or both (`"2027-03-31T14:30"`). Default `"date"`. */
  readonly type?: "date" | "time" | "datetime-local";
  /** The first one the calendar offers, written like `value`. Who types can still go below it. */
  readonly min?: MaybeSignal<string>;
  /** The last one the calendar offers, written like `value`. Who types can still go above it. */
  readonly max?: MaybeSignal<string>;
  /** `"bday"` when it is the user's own birthday: the browser can fill it in. */
  readonly autocomplete?: "bday" | "off";
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether it has to be filled in. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * A day, a time, or both. It is the browser's own field: it writes dates the
 * way people are used to, and opens the calendar their device has.
 *
 * It doesn't change what someone typed. When that is too early or too late, say so in `error`.
 *
 * @param props - its label, the signal that holds the date, and the range
 * @returns the element around the label and the field
 *
 * @example
 * ```ts
 * const arrival = $(Mut("2027-03-31"));
 * DateField({ label: "Arrival", value: arrival, min: "2027-01-01" });
 * ```
 */
export function DateField(props: DateFieldProps): HTMLDivElement {
  const { value, type = "date", min, max, autocomplete, name, required = false, disabled = false } = props;
  const id = newId("field");
  return div({ class: "fui-field" }, () => {
    label({ class: "fui-label", htmlFor: id }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    const field = input({
      type,
      id,
      class: "fui-input fui-date",
      required,
      disabled,
      ariaInvalid: invalid(props),
      ariaDescribedBy: describedBy(id, props),
      ...(autocomplete === undefined ? {} : { autocomplete }),
      ...(name === undefined ? {} : { name }),
      oninput: (e) => (value.value = e.currentTarget.value),
    });
    for (const [end, at] of [["min", min], ["max", max]] as const) {
      if (at !== undefined) $e(() => field.setAttribute(end, isSignal(at) ? at.value : at));
    }
    // Only when it is another date: a day without its month is "" to the browser too, and writing that would take the day away
    $e(() => {
      if (field.value !== value.value) field.value = value.value;
    });
    Messages(id, props);
  });
}
