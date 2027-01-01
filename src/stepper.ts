import { $, button, div, isSignal, li, ol, span, type MaybeSignal } from "@fia/core";
import { Icon } from "./icon";

/** What {@link Stepper} takes. */
export interface StepperProps {
  /** What the steps are for, for screen readers: "Your order". */
  readonly label: string;
  /** The steps, in order. */
  readonly steps: readonly {
    /** What it is called, in a word or two. */
    readonly label: string;
    /** A second line about it, such as "Optional". */
    readonly text?: string;
  }[];
  /** The step people are on, from 1. One more than there are steps: all of them are done. */
  readonly step: MaybeSignal<number>;
  /** Goes back to a step that is done. With it, those steps are buttons. */
  readonly onback?: (step: number) => void;
  /** Below each other, also where there is room. */
  readonly vertical?: boolean;
  /** What screen readers say before a step that is done. Default `"Done"`. */
  readonly doneLabel?: string;
  /** How to say where people are. Default ``(n, all) => `Step ${n} of ${all}` ``. */
  readonly stepLabel?: (step: number, steps: number) => string;
}

/**
 * Where people are in something that takes several steps, such as an order.
 * Show the current step's part yourself, and move the focus to its heading
 * when it changes.
 *
 * @param props - what the steps are for, the steps, and the one people are on
 * @returns the element around the steps
 *
 * @example
 * ```ts
 * const step = $(Mut(1));
 * Stepper({ label: "Your order", step, steps: [{ label: "Delivery" }, { label: "Payment" }, { label: "Check" }], onback: (n) => (step.value = n) });
 * ```
 */
export function Stepper(props: StepperProps): HTMLDivElement {
  const { label, steps, step, onback, vertical = false, doneLabel = "Done", stepLabel = (n, all) => `Step ${n} of ${all}` } = props;
  const now = $(() => (isSignal(step) ? step.value : step));
  return div({ class: vertical ? "fui-stepper fui-stepper-vertical" : "fui-stepper" }, () => {
    // Screen readers say it when it changes
    span({ class: "fui-hidden", role: "status", textContent: $(() => {
      const at = steps[now.value - 1];
      return at === undefined ? "" : `${stepLabel(now.value, steps.length)}: ${at.label}`;
    }) });
    ol({ role: "list", class: "fui-steps", ariaLabel: label }, () => {
      steps.forEach((s, i) => {
        const n = i + 1;
        const done = $(() => n < now.value);
        const current = $(() => (now.value === n ? "step" : undefined));
        const content = (): void => {
          span({ class: "fui-step-mark", ariaHidden: true }, () => {
            span({ class: "fui-step-number", textContent: String(n) });
            Icon("m6 12.5 4 4 8-9");
          });
          span({ class: "fui-step-words" }, () => {
            span({ class: "fui-hidden", textContent: $(() => (done.value ? `${doneLabel}: ` : "")) });
            span({ class: "fui-step-label", textContent: s.label });
            if (s.text !== undefined) span({ class: "fui-step-text", textContent: s.text });
          });
        };
        li({ class: { "fui-step": true, "fui-step-done": done } }, () => {
          if (onback === undefined) {
            span({ class: "fui-step-body", ariaCurrent: current }, content);
            return;
          }
          // A button also when it can't be pressed: after going back, the focus is still on it
          button({
            type: "button",
            class: "fui-step-body",
            ariaCurrent: current,
            ariaDisabled: $(() => (done.value ? undefined : "true")),
            onclick: () => {
              if (done.peek()) onback(n);
            },
          }, content);
        });
      });
    });
  });
}
