import { $, Mut, Show, img, span } from "@fia/core";
import type { Color, Size } from "./types";

/** What {@link Avatar} takes. */
export interface AvatarProps {
  /** Whose it is. Its first letters show without a picture, and it is the picture's text for screen readers. */
  readonly name: string;
  /** The address of a picture, about twice as wide as the avatar. */
  readonly src?: string;
  /** Its size. Default `"medium"`. */
  readonly size?: Size;
  /** Whether the name is next to it already: screen readers then say it once. */
  readonly decorative?: boolean;
}

const first = (word: string | undefined): string => [...(word ?? "")][0]?.toUpperCase() ?? "";

/** "Ada King Lovelace" is AL */
const initials = (name: string): string => {
  const words = name.split(/\s+/).filter((word) => word !== "");
  return first(words[0]) + (words.length > 1 ? first(words.at(-1)) : "");
};

const COLORS = ["primary", "neutral", "success", "warning", "error"] as const;

/** The same name always has the same color */
const colorOf = (name: string): Color => {
  let sum = 0;
  for (const letter of name) sum = (sum * 31 + (letter.codePointAt(0) ?? 0)) % 9973;
  return COLORS[sum % COLORS.length] ?? "neutral";
};

/**
 * A person, or something else with a name, as a round picture. Without one, or
 * when it doesn't load, it shows the first letters of the name.
 *
 * @param props - whose it is, and the picture
 * @returns the element the picture or the letters are in
 *
 * @example
 * ```ts
 * Avatar({ name: "Ada Lovelace", src: "/people/ada.jpg" });
 * Avatar({ name: "Grace Hopper", size: "large" });
 * ```
 */
export function Avatar(props: AvatarProps): HTMLSpanElement {
  const { name, src, size = "medium", decorative = false } = props;
  const failed = $(Mut(false));
  const letters = (): void => {
    if (decorative) span({ class: "fui-avatar-letters", ariaHidden: true, textContent: initials(name) });
    else span({ class: "fui-avatar-letters", role: "img", ariaLabel: name, textContent: initials(name) });
  };
  return span({ class: ["fui-avatar", `fui-avatar-${size}`, `fui-${colorOf(name)}`] }, () => {
    if (src === undefined) letters();
    else Show(failed, { then: letters, else: () => void img({ class: "fui-avatar-picture", src, alt: decorative ? "" : name, onerror: () => (failed.value = true) }) });
  });
}
