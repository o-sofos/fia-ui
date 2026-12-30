/** What a component's color says: the main action, nothing special, or how something went. */
export type Color = "primary" | "neutral" | "success" | "warning" | "error";

/** How big a component is. */
export type Size = "small" | "medium" | "large";

/** One of the things to choose from in a `Select` or a `RadioGroup`. */
export interface Option<T extends string> {
  /** What the signal holds when it is chosen. */
  readonly value: T;
  /** What people read. */
  readonly label: string;
  /** Whether it can't be chosen. */
  readonly disabled?: boolean;
}
