import { $, Mut, div, p } from "@fia/core";
import { TreeView } from "@fia/ui";

export default function Basic() {
  const chosen = $(Mut<string | undefined>("oak"));
  return div({ class: "stack" }, () => {
    TreeView({
      label: "Plants",
      value: chosen,
      items: [
        { value: "trees", label: "Trees", items: [
          { value: "oak", label: "Oak" },
          { value: "conifers", label: "Conifers", items: [
            { value: "pine", label: "Pine" },
            { value: "yew", label: "Yew" },
          ] },
        ] },
        { value: "ferns", label: "Ferns" },
        { value: "mosses", label: "Mosses" },
      ],
    });
    p({ role: "status", textContent: $(() => (chosen.value === undefined ? "" : `You chose: ${chosen.value}`)) });
  });
}
