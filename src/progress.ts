import { $, $e, div, isSignal, label, progress, span, svg, svgCircle, type MaybeSignal } from "@fia/core";
import { newId } from "./ids";

/** What {@link Progress} takes. */
export interface ProgressProps {
  /** What is going on: "Uploading 3 photos". It is also its name for screen readers. */
  readonly label: string;
  /** How far it is. Left out, or `undefined`, nobody knows: it moves until it is done. */
  readonly value?: MaybeSignal<number | undefined>;
  /** What `value` is when it is done. Default 100. */
  readonly max?: number;
  /** Default `"line"`. */
  readonly shape?: "line" | "circle";
  /** How to say how far it is. Default: as a percentage. */
  readonly format?: (value: number, max: number) => string;
  /** Whether the label is for screen readers only, where the page shows it already. */
  readonly labelHidden?: boolean;
}

const percent = (value: number, max: number): string => `${Math.round((value / max) * 100)}%`;

/**
 * How far something is that takes a while, or only that it is going on. Take
 * it away when it is done, and say so, for example in a `Snackbar`.
 *
 * @param props - what is going on, and how far it is
 * @returns the element around the label and the line or circle
 *
 * @example
 * ```ts
 * const sent = $(Mut(0));
 * Progress({ label: "Uploading", value: sent });
 * Progress({ label: "Looking for flights", shape: "circle" });
 * ```
 */
export function Progress(props: ProgressProps): HTMLDivElement {
  const { value, max = 100, shape = "line", format = percent, labelHidden = false } = props;
  const id = newId("progress");
  const now = $(() => {
    const at = isSignal(value) ? value.value : value;
    return at === undefined ? undefined : Math.min(Math.max(at, 0), max);
  });
  const said = $(() => (now.value === undefined ? undefined : format(now.value, max)));
  const look = labelHidden ? "fui-hidden" : "fui-label";

  if (shape === "circle") {
    return div({ class: "fui-progress-round" }, () => {
      div({ class: "fui-progress-ring", role: "progressbar", ariaLabelledBy: id, ariaValueMin: 0, ariaValueMax: max, ariaValueNow: now, ariaValueText: said }, () => {
        svg({ ariaHidden: true, viewBox: "0 0 40 40", fill: "none", strokeWidth: 4 }, () => {
          svgCircle({ class: "fui-progress-track", cx: 20, cy: 20, r: 17 });
          svgCircle({ class: "fui-progress-part", cx: 20, cy: 20, r: 17, pathLength: 100, strokeLinecap: "round", strokeDasharray: $(() => `${now.value === undefined ? 28 : (now.value / max) * 100} 200`) });
        });
      });
      span({ id, class: look, textContent: props.label });
      span({ class: "fui-slider-value", ariaHidden: true, textContent: $(() => said.value ?? "") });
    });
  }
  return div({ class: "fui-field" }, () => {
    div({ class: "fui-slider-head" }, () => {
      label({ class: look, htmlFor: id, textContent: props.label });
      // The line says it itself
      span({ class: "fui-slider-value", ariaHidden: true, textContent: $(() => said.value ?? "") });
    });
    const line = progress({ id, class: "fui-progress", max, ariaValueText: said });
    // Only without the attribute does the browser take it that nobody knows: 0 is something else
    $e(() => {
      if (now.value === undefined) line.removeAttribute("value");
      else line.value = now.value;
    });
  });
}
