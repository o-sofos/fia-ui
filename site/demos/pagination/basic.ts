import { $, Mut, div, p } from "@fia/core";
import { Pagination } from "@fia/ui";

export default function Basic() {
  const page = $(Mut(1));
  return div({ class: "stack middle" }, () => {
    p($(() => `Results ${page.value * 10 - 9} to ${page.value * 10}`), { role: "status" });
    Pagination({ page, pages: 12, label: "Pages of results" });
  });
}
