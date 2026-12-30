import { $, p, type MaybeSignal, type Signal } from "@fia/core";

/** What a field can say below itself: help that is always there, and what is wrong. */
export interface MessageProps {
  /** Help that is always there, such as the format to use. */
  readonly helper?: string;
  /** What is wrong, as a sentence. Empty while nothing is. Screen readers hear it when it comes up, and again with the field. */
  readonly error?: MaybeSignal<string>;
}

const wrong = (error: MessageProps["error"]): string => (typeof error === "string" ? error : (error?.value ?? ""));

/** Whether a field is wrong, for its `ariaInvalid`. */
export const invalid = ({ error }: MessageProps): Signal<"true" | undefined> => $(() => (wrong(error) === "" ? undefined : "true"));

/** The ids of what there is to say about the field with this id, for its `ariaDescribedBy`. */
export const describedBy = (field: string, { helper, error }: MessageProps): Signal<string | undefined> =>
  $(() => [wrong(error) === "" ? "" : `${field}-error`, helper === undefined ? "" : `${field}-help`].filter((id) => id !== "").join(" ") || undefined);

/** What there is to say about the field with this id, below it. */
export function Messages(field: string, { helper, error }: MessageProps): void {
  // Always on the page: screen readers say only what changes inside it
  if (error !== undefined) p({ id: `${field}-error`, class: "fui-message fui-message-error", role: "alert", textContent: error });
  if (helper !== undefined) p({ id: `${field}-help`, class: "fui-message", textContent: helper });
}
