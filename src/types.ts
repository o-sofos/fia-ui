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

/** What a phone's keyboard shows while someone types in a field. Neither prop checks what is typed. */
export interface KeyboardProps {
  /** Which keys: `"numeric"` for a code, `"decimal"` for a price. Left out, the field's `type` decides. */
  readonly inputMode?: "text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search";
  /** What the Enter key says it does. */
  readonly enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send";
}
