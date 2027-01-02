import { $, div, fieldset, input, isSignal, label, legend, span, svg, svgPath, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";

/** What {@link Rating} takes. */
export interface RatingProps extends MessageProps {
  /** What to rate. Screen readers say it before the stars. */
  readonly label: string;
  /** How many stars it got, from 1. With 0, none is chosen yet. */
  readonly value: WritableSignal<number>;
  /** How many stars there are. Default 5. */
  readonly max?: number;
  /** What screen readers say for a star. Default ``(stars) => (stars === 1 ? "1 star" : `${stars} stars`)``. */
  readonly starLabel?: (stars: number) => string;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether one has to be chosen. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/** What {@link Stars} takes. */
export interface StarsProps {
  /** How many stars it got. Parts of one show too: 4.3. */
  readonly value: MaybeSignal<number>;
  /** How many there are. Default 5. */
  readonly max?: number;
  /** What screen readers say. Default ``(value, max) => `${value} of ${max} stars` ``. */
  readonly label?: (value: number, max: number) => string;
}

const Star = (): SVGSVGElement =>
  svg({ class: "fui-star-shape", ariaHidden: true, viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.75, strokeLinejoin: "round" }, () => {
    svgPath({ d: "m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" });
  });

/**
 * Asks how good something was, in stars. They work like radio buttons: the
 * arrow keys choose another. To show what others said, use `Stars`.
 *
 * @param props - what to rate, and the signal that holds the stars
 * @returns the `<fieldset>` around the stars
 *
 * @example
 * ```ts
 * const stars = $(Mut(0));
 * Rating({ label: "How was your stay?", value: stars });
 * ```
 */
export function Rating(props: RatingProps): HTMLFieldSetElement {
  const { value, max = 5, starLabel = (n) => (n === 1 ? "1 star" : `${n} stars`), name = newId("rating"), required = false, disabled = false } = props;
  const id = newId("group");
  return fieldset({ class: "fui-group", role: "radiogroup", disabled, ...(required ? { ariaRequired: "true" as const } : {}), ariaInvalid: invalid(props), ...(props.helper === undefined && props.error === undefined ? {} : { ariaDescribedBy: describedBy(id, props) }) }, () => {
    legend({ class: "fui-label" }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    div({ class: "fui-rating" }, () => {
      for (let n = 1; n <= max; n++) {
        label({ class: { "fui-rate": true, "fui-rate-on": $(() => n <= value.value) } }, () => {
          input({ type: "radio", class: "fui-toggle-radio", name, value: String(n), required, checked: $(() => value.value === n), onchange: () => (value.value = n) });
          Star();
          span({ class: "fui-hidden", textContent: starLabel(n) });
        });
      }
    });
    Messages(id, props);
  });
}

/**
 * How many stars something got, to look at. Put the number next to it: not
 * everyone can count them.
 *
 * @param props - how many it got, and of how many
 * @returns the element around the stars
 *
 * @example
 * ```ts
 * Stars({ value: 4.3 });
 * ```
 */
export function Stars(props: StarsProps): HTMLSpanElement {
  const { value, max = 5, label: say = (n, all) => `${n} of ${all} stars` } = props;
  const now = (): number => (isSignal(value) ? value.value : value);
  const filled = $(() => `${Math.max(0, Math.min(now() / max, 1)) * 100}%`);
  return span({ class: "fui-stars", role: "img", ariaLabel: $(() => say(now(), max)) }, () => {
    for (const look of ["fui-stars-all", "fui-stars-on"]) {
      span({ class: look, ariaHidden: true, style: { "--filled": filled } }, () => {
        for (let n = 1; n <= max; n++) Star();
      });
    }
  });
}
