import { $, $e, Mut, li, span, ul, untrack, type Signal, type WritableSignal } from "@fia/core";
import { Icon } from "./icon";

/** One line of a {@link TreeView}, with what is in it. */
export interface TreeItem<T extends string> {
  /** What the signal holds when it is chosen. Every line has its own. */
  readonly value: T;
  /** What people read. */
  readonly label: string;
  /** Draws an icon before the label. It is decoration: the label says it. */
  readonly icon?: () => void;
  /** What is in it. With it, the line opens and closes. */
  readonly items?: readonly TreeItem<T>[];
  /** Whether it is open at first. */
  readonly open?: boolean;
}

/** What {@link TreeView} takes. */
export interface TreeViewProps<T extends string> {
  /** What is in the tree, for screen readers. */
  readonly label: string;
  /** The value of the chosen line, or `undefined` while there is none. When it changes, the lines above it open. */
  readonly value: WritableSignal<T | undefined>;
  /** The lines at the top, with what is in them. */
  readonly items: readonly TreeItem<T>[];
}

interface Row {
  readonly item: TreeItem<string>;
  readonly level: number;
  /** Which one it is of those next to it, from 1 */
  readonly place: number;
  readonly among: number;
  readonly parent: Row | undefined;
  readonly open: WritableSignal<boolean>;
  /** Whether all above it are open */
  readonly shown: Signal<boolean>;
}

const rowsOf = (items: readonly TreeItem<string>[], parent: Row | undefined): Row[] =>
  items.flatMap((item, i) => {
    const row: Row = {
      item,
      level: parent === undefined ? 1 : parent.level + 1,
      place: i + 1,
      among: items.length,
      parent,
      open: $(Mut(item.open ?? false)),
      shown: $(() => parent === undefined || (parent.open.value && parent.shown.value)),
    };
    return [row, ...rowsOf(item.items ?? [], row)];
  });

/**
 * Things in things: files in folders, the parts of a book. A press chooses a
 * line, and opens or closes it when there is something in it. The arrow keys
 * move, open and close; Home, End and the first letter of a line jump.
 *
 * For one level, use a `List`; for a few things that open, an `Accordion`.
 *
 * @param props - what is in it, and the signal that holds the chosen line
 * @returns the element around the lines
 *
 * @example
 * ```ts
 * const file = $(Mut<"src" | "main" | "readme" | undefined>(undefined));
 * TreeView({ label: "Files", value: file, items: [
 *   { value: "src", label: "src", open: true, items: [{ value: "main", label: "main.ts" }] },
 *   { value: "readme", label: "README.md" },
 * ] });
 * ```
 */
export function TreeView<T extends string>(props: TreeViewProps<T>): HTMLUListElement;
export function TreeView(props: TreeViewProps<string>): HTMLUListElement {
  const { label, value, items } = props;
  const rows = rowsOf(items, undefined);
  const lines = new Map<Row, HTMLElement>();
  /** The one Tab goes to */
  const at = $(Mut(rows[0]?.item.value ?? ""));

  const go = (row: Row | undefined): void => {
    if (row === undefined) return;
    at.value = row.item.value;
    lines.get(row)?.focus();
  };
  const press = (row: Row): void => {
    at.value = row.item.value;
    value.value = row.item.value;
    if (row.item.items) row.open.value = !row.open.value;
  };

  $e(() => {
    const now = value.value;
    const chosen = rows.find((row) => row.item.value === now);
    if (chosen === undefined) return;
    untrack(() => {
      at.value = chosen.item.value;
      for (let above = chosen.parent; above; above = above.parent) above.open.value = true;
    });
  });

  // Every line is next to the others and says its level: in one that is around its own lines, a press in the middle of it would be on one of those
  return ul({
    role: "tree",
    class: "fui-tree",
    ariaLabel: label,
    onkeydown: (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const all = rows.filter((row) => row.shown.peek());
      const now = all.findIndex((row) => lines.get(row) === e.target);
      const row = all[now];
      if (row === undefined) return;
      const [into, out] = getComputedStyle(e.currentTarget).direction === "rtl" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
      const branch = row.item.items !== undefined;
      if (e.key === "ArrowDown") go(all[now + 1]);
      else if (e.key === "ArrowUp") go(all[now - 1]);
      else if (e.key === "Home") go(all[0]);
      else if (e.key === "End") go(all.at(-1));
      else if (e.key === into) {
        if (branch && !row.open.peek()) row.open.value = true;
        else if (branch) go(all[now + 1]);
      } else if (e.key === out) {
        if (branch && row.open.peek()) row.open.value = false;
        else go(row.parent);
      } else if (e.key === "Enter" || e.key === " ") press(row);
      else if (e.key.length === 1) {
        const starts = (other: Row): boolean => other.item.label.toLowerCase().startsWith(e.key.toLowerCase());
        go(all.find((other, i) => i > now && starts(other)) ?? all.find(starts));
      } else return;
      e.preventDefault();
    },
  }, () => {
    for (const row of rows) {
      const { item, level, place, among } = row;
      lines.set(row, li({
        role: "treeitem",
        class: "fui-tree-item",
        style: { "--level": String(level - 1) },
        ariaLevel: level,
        ariaPosInSet: place,
        ariaSetSize: among,
        ariaSelected: $(() => (value.value === item.value ? "true" : "false")),
        ...(item.items ? { ariaExpanded: row.open } : {}),
        tabIndex: $(() => (at.value === item.value ? 0 : -1)),
        hidden: $(() => !row.shown.value),
        onclick: () => press(row),
      }, () => {
        span({ class: "fui-tree-arrow", ariaHidden: true }, () => {
          if (item.items) Icon("m9 6 6 6-6 6");
        });
        if (item.icon) span({ class: "fui-tree-icon", ariaHidden: true }, item.icon);
        span({ class: "fui-tree-label", textContent: item.label });
      }));
    }
  });
}
