import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Types() {
  const phone = $(Mut(""));
  const password = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Phone", type: "tel", value: phone, autocomplete: "tel", helper: "With the country code, such as +351." });
    TextField({ label: "New password", type: "password", value: password, autocomplete: "new-password", helper: "12 characters or more." });
  });
}
