import { $, Mut, div, p } from "@fia/core";
import { Rating } from "@fia/ui";

const WORDS = ["", "Bad", "Not good", "All right", "Good", "Great"];

export default function Basic() {
  const stars = $(Mut(4));
  return div({ class: "stack" }, () => {
    Rating({ label: "How was your stay?", value: stars });
    p({ role: "status", textContent: $(() => WORDS[stars.value] ?? "") });
  });
}
