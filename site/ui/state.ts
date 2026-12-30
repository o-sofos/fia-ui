/**
 * Where the reader is and which theme they use. Both start as the prerendered
 * page has them, and start() then reads the browser's.
 */

import { $, $e, Mut, onCleanup, tryCatch } from "@fia/core";
import { pageOf } from "../pages";

export interface Route {
  /** A component's slug, or "" for the front page */
  readonly slug: string;
  /** The id of a heading, or "" */
  readonly anchor: string;
}

const hash = $(Mut(""));
export const route = $((): Route => {
  const [path = "", anchor = ""] = hash.value.replace(/^#\/?/, "").split("#");
  return { slug: path.replace(/\/$/, ""), anchor };
});
export const slug = $(() => route.value.slug);

export type Theme = "light" | "dark";
export const THEME_KEY = "fia-ui-theme";
export const theme = $(Mut<Theme>("light"));

/** Whether the sidebar is open, on a screen too narrow to always show it */
export const navOpen = $(Mut(false));

export function toggleTheme(): void {
  theme.value = theme.value === "dark" ? "light" : "dark";
  // Storage may be blocked: the choice then lasts for this page
  void tryCatch(() => localStorage.setItem(THEME_KEY, theme.value)).ok;
}

/** Follow the address and the theme. Call it while rendering, after the page. */
export function start(): void {
  theme.value = document.documentElement.dataset["theme"] === "dark" ? "dark" : "light";
  hash.value = location.hash;
  const moved = (): void => {
    hash.value = location.hash;
    navOpen.value = false;
  };
  window.addEventListener("hashchange", moved);
  onCleanup(() => window.removeEventListener("hashchange", moved));

  $e(() => {
    document.documentElement.dataset["theme"] = theme.value;
  });
  $e(() => {
    const page = pageOf(slug.value);
    document.title = page ? `${page.name} · Fia UI` : "Components · Fia UI";
  });
}

/** The theme before the first paint, so that a dark page doesn't flash white */
export const THEME_SCRIPT = `try {
  var t = localStorage.getItem("${THEME_KEY}");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
} catch (e) {}`;

