import { $, div, input, label, span, type MaybeSignal, type WritableSignal } from "@fia/core";
import { newId } from "./ids";

/** What {@link Slider} takes. */
export interface SliderProps {
  /** What it sets. It is the slider's name for screen readers. */
  readonly label: string;
  /** The number. */
  readonly value: WritableSignal<number>;
  /** The lowest. Default 0. */
  readonly min?: number;
  /** The highest. Default 100. */
  readonly max?: number;
  /** How far one step goes. Default 1. */
  readonly step?: number;
  /** How to say the number, on the screen and to screen readers: ``(n) => `${n} minutes` ``. */
  readonly format?: (value: number) => string;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

/**
 * A number from a range, when about right is good enough. The arrow keys,
 * Home, End and Page Up and Down work too. For an exact number, use a field.
 *
 * @param props - its label, the signal that holds the number, and the range
 * @returns the element around the label, the number and the slider
 *
 * @example
 * ```ts
 * const volume = $(Mut(40));
 * Slider({ label: "Volume", value: volume, format: (n) => `${n}%` });
 * ```
 */
export function Slider(props: SliderProps): HTMLDivElement {
  const { value, min = 0, max = 100, step = 1, format = String, name, disabled = false } = props;
  const id = newId("slider");
  const said = $(() => format(value.value));
  const filled = $(() => `${max > min ? ((value.value - min) / (max - min)) * 100 : 0}%`);
  return div({ class: "fui-field" }, () => {
    div({ class: "fui-slider-head" }, () => {
      label({ class: "fui-label", htmlFor: id, textContent: props.label });
      // The slider says it itself
      span({ class: "fui-slider-value", ariaHidden: true, textContent: said });
    });
    input({ type: "range", id, class: "fui-slider", min, max, step, disabled, value, ariaValueText: said, style: { "--filled": filled }, ...(name === undefined ? {} : { name }), oninput: (e) => (value.value = e.currentTarget.valueAsNumber) });
  });
}
