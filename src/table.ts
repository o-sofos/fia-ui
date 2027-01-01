import { $, Each, Mut, Show, batch, button, caption, div, onCleanup, span, table, tbody, td, th, thead, tr } from "@fia/core";
import { newId } from "./ids";

/** What a cell holds: text, a number, or what the function drew. */
export type CellContent = string | number | Node | void;

/** One column of a {@link Table}. */
export interface Column<Row extends object> {
  /** What the column holds. */
  readonly header: string;
  /** What a row has in this column: text, or a function's own elements, such as a `Button`. */
  readonly cell: (row: Row) => CellContent;
  /** What to sort by. With it, the header is a button that sorts. Rows without a value come last. */
  readonly sort?: (row: Row) => string | number | undefined;
  /** How the table is sorted at first. Give it to one column, which has a `sort`. */
  readonly sorted?: "ascending" | "descending";
  /** `"end"` for numbers, so that their digits line up. Default `"start"`. */
  readonly align?: "start" | "end";
}

/** What {@link Table} takes. */
export interface TableProps<Row extends object> {
  /** What the table is about. It is shown above it, and is its name for screen readers. */
  readonly caption: string;
  /** The columns, in order. The first one names its row, so start with the one that tells rows apart. */
  readonly columns: readonly [Column<Row>, ...Column<Row>[]];
  /** The rows. With a function or a signal, as in `Each`, the table follows what it reads. */
  readonly rows: readonly Row[] | (() => readonly Row[]);
  /** What it says without rows. Default `"Nothing to show"`. */
  readonly empty?: string;
  /** What screen readers say when a press has sorted it. Default ``(header, direction) => `${header}: sorted ${direction}` ``. */
  readonly sortLabel?: (header: string, direction: "ascending" | "descending") => string;
}

const words = /*#__PURE__*/ new Intl.Collator(undefined, { numeric: true });
const compare = (x: string | number, y: string | number): number => (typeof x === "number" && typeof y === "number" ? x - y : words.compare(String(x), String(y)));

/**
 * Rows and columns. A column with a `sort` has a button in its header; a wide
 * table scrolls sideways in its own box.
 *
 * @param props - what it is about, its columns, and its rows
 * @returns the element around the table
 *
 * @example
 * ```ts
 * Table({ caption: "Invoices", rows: invoices, columns: [
 *   { header: "Number", cell: (i) => i.number },
 *   { header: "Total", cell: (i) => `€${i.total}`, sort: (i) => i.total, align: "end" },
 * ] });
 * ```
 */
export function Table<Row extends object>(props: TableProps<Row>): HTMLDivElement {
  const { columns, rows, empty = "Nothing to show", sortLabel = (header, direction) => `${header}: sorted ${direction}` } = props;
  const id = newId("table");
  const at = columns.findIndex((c) => c.sorted !== undefined && c.sort !== undefined);
  const order = $({ column: at, down: columns[at]?.sorted === "descending" }, "column", "down");
  const all = (): readonly Row[] => (typeof rows === "function" ? rows() : rows);

  const sorted = (): readonly Row[] => {
    const by = columns[order.column]?.sort;
    const down = order.down;
    if (by === undefined) return all();
    return all()
      .map((row) => ({ row, key: by(row) }))
      .sort((x, y) => {
        if (x.key === undefined || y.key === undefined) return Number(x.key === undefined) - Number(y.key === undefined);
        return down ? compare(y.key, x.key) : compare(x.key, y.key);
      })
      .map(({ row }) => row);
  };

  /** What a press did: few screen readers say it when `aria-sort` changes */
  const told = $(Mut(""));
  /** Whether it is wider than its box. Only then does Tab stop at it, for the arrow keys to scroll it */
  const scrolls = $(Mut(false));

  return div({ class: "fui-table-box", role: "group", ariaLabelledBy: id, tabIndex: $(() => (scrolls.value ? 0 : undefined)) }, (box) => {
    const inside = table({ class: "fui-table" }, () => {
      caption({ id, class: "fui-table-caption", textContent: props.caption });
      thead(() => {
        tr(() => {
          columns.forEach(({ header, sort, align = "start" }, column) => {
            const look = `fui-cell-${align}`;
            if (sort === undefined) {
              th({ scope: "col", class: look, textContent: header });
              return;
            }
            const now = $(() => (order.column !== column ? "none" : order.down ? "descending" : "ascending"));
            th({ scope: "col", class: look, ariaSort: now }, () => {
              button({
                type: "button",
                class: "fui-table-sort",
                onclick: () => {
                  batch(() => {
                    order.down = order.column === column && !order.down;
                    order.column = column;
                    told.value = sortLabel(header, order.down ? "descending" : "ascending");
                  });
                },
              }, () => {
                span(header);
                span({ class: "fui-table-arrow", ariaHidden: true });
              });
            });
          });
        });
      });
      tbody(() => {
        Each(sorted, (row) => {
          tr(() => {
            columns.forEach(({ cell, align = "start" }, column) => {
              const content = (): void => {
                const said = cell(row);
                if (typeof said === "string" || typeof said === "number") span(String(said));
              };
              if (column === 0) th({ scope: "row", class: `fui-cell-${align}` }, content);
              else td({ class: `fui-cell-${align}` }, content);
            });
          });
        });
        Show(() => all().length === 0, () => {
          tr(() => {
            td({ colSpan: columns.length, class: "fui-table-empty", textContent: empty });
          });
        });
      });
    });
    span({ class: "fui-hidden", role: "status", textContent: told });
    const sizes = new ResizeObserver(() => {
      // More than the pixel that rounding can make of it
      scrolls.value = box.scrollWidth > box.clientWidth + 1;
    });
    sizes.observe(box);
    sizes.observe(inside);
    onCleanup(() => sizes.disconnect());
  });
}
