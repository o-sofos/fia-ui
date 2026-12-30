import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Rows() {
  const note = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Note for the courier", value: note, rows: 4, placeholder: "The bell doesn't work" });
  });
}
