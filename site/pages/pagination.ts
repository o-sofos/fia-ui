import type { PaginationProps } from "@fia/ui";
import basic from "../demos/pagination/basic";
import table from "../demos/pagination/table";
import type { ComponentPage, PropsOf } from "./types";

export const PAGINATION: ComponentPage = {
  slug: "pagination",
  name: "Pagination",
  intro: "Buttons for the pages of something long.",
  sections: [
    { id: "basic", title: "Basic pagination", file: "pagination/basic", demo: basic, text: "It writes the page to the signal, and you show that part. However many pages there are, the buttons stay in place." },
    { id: "table", title: "With a table", file: "pagination/table", demo: table, text: "A Table shows the rows it gets, so give it those of one page. Sorting then works within that page." },
  ],
  props: {
    page: { type: "WritableSignal<number>", required: true, text: "The page people are on, from 1." },
    pages: { type: "number | Signal<number>", required: true, text: "How many there are." },
    label: { type: "string", initial: "\"Pages\"", text: "What the pages are of, for screen readers." },
    previousLabel: { type: "string", initial: "\"Previous\"", text: "What the arrow back is called." },
    nextLabel: { type: "string", initial: "\"Next\"", text: "What the arrow on is called." },
    pageLabel: { type: "(page: number) => string", text: "What the button of a page is called. Without it, \"Page 3\"." },
  } satisfies PropsOf<PaginationProps>,
};
