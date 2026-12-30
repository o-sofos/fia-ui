import { $, Mut, p } from "@fia/core";
import { Tabs } from "@fia/ui";

export default function Basic() {
  const tab = $(Mut<"details" | "reviews" | "delivery">("details"));
  return Tabs({
    label: "About this lamp",
    value: tab,
    tabs: [
      { value: "details", label: "Details", content: () => void p("Oak and brass, 42 cm high.") },
      { value: "reviews", label: "Reviews", content: () => void p("4.6 out of 5, from 128 people.") },
      { value: "delivery", label: "Delivery", content: () => void p("In three working days, at no cost.") },
    ],
  });
}
