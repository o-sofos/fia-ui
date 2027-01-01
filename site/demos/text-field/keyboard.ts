import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Keyboard() {
  const code = $(Mut(""));
  const price = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Code from your phone", value: code, inputMode: "numeric", autocomplete: "one-time-code", enterKeyHint: "done", helper: "6 digits." });
    TextField({ label: "Price in euros", value: price, inputMode: "decimal", enterKeyHint: "next" });
  });
}
