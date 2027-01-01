import type { TableProps } from "@fia/ui";
import basic from "../demos/table/basic";
import sort from "../demos/table/sort";
import signal from "../demos/table/signal";
import type { ComponentPage, PropsOf } from "./types";

export const TABLE: ComponentPage = {
  slug: "table",
  name: "Table",
  intro: "Rows and columns, which can be sorted.",
  sections: [
    { id: "basic", title: "Basic table", file: "table/basic", demo: basic, text: "The first column names its row, so start with the one that tells rows apart. `align: \"end\"` lines up the digits of numbers. A table that is too wide scrolls in its own box." },
    { id: "sort", title: "Sorting", file: "table/sort", demo: sort, text: "A column with a `sort` has a button in its header. `sort` gives the value to compare, which can differ from what the cell shows. `sorted` says how the table starts." },
    { id: "signal", title: "Rows that change", file: "table/signal", demo: signal, text: "Give `rows` a function, as in `Each`, or a signal, and the table follows what it reads. A cell can draw its own elements, such as a Button." },
  ],
  props: {
    caption: { type: "string", required: true, text: "What the table is about. It is shown above it, and is its name for screen readers." },
    columns: { type: "Column<Row>[]", required: true, text: "The columns: a `header` and a `cell` function, and maybe `sort`, `sorted` and `align`. At least one." },
    rows: { type: "Row[] | (() => Row[]) | Signal<Row[]>", required: true, text: "The rows, which are objects. With a function or a signal, as in `Each`, the table follows what it reads." },
    empty: { type: "string", initial: "\"Nothing to show\"", text: "What it says without rows." },
    sortLabel: { type: "(header: string, direction: \"ascending\" | \"descending\") => string", text: "What screen readers say when a press has sorted it. Without it, \"Total: sorted ascending\"." },
  } satisfies PropsOf<TableProps<object>>,
};
