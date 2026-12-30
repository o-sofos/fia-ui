/**
 * Runs while the site is bundled (a Bun macro) and gives the text of every
 * demo, by its path without `.ts`: the code a page shows is the code it runs.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function demoSources(): Record<string, string> {
  const root = join(import.meta.dir, "demos");
  const found: Record<string, string> = {};
  for (const file of readdirSync(root, { recursive: true, encoding: "utf8" }).sort()) {
    if (file.endsWith(".ts")) found[file.slice(0, -3)] = readFileSync(join(root, file), "utf8");
  }
  return found;
}
