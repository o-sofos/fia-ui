import { $, Mut, div, p } from "@fia/core";
import { ToggleButton } from "@fia/ui";

export default function Basic() {
  const bold = $(Mut(true));
  const italic = $(Mut(false));
  return div({ class: "stack" }, () => {
    div({ class: "row", role: "group", ariaLabel: "Style of the text" }, () => {
      ToggleButton({ label: "Bold", pressed: bold });
      ToggleButton({ label: "Italic", pressed: italic });
    });
    p("The ferry leaves at noon.", {
      style: { fontWeight: $(() => (bold.value ? "700" : "400")), fontStyle: $(() => (italic.value ? "italic" : "normal")) },
    });
  });
}
