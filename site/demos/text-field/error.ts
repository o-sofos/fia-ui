import { $, Mut, form } from "@fia/core";
import { Button, TextField } from "@fia/ui";

export default function WithError() {
  const email = $(Mut(""));
  const error = $(Mut(""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      error.value = email.value.includes("@") ? "" : "Enter an email like ana@example.org.";
    },
  }, () => {
    TextField({ label: "Email", type: "email", value: email, error, required: true, autocomplete: "email" });
    Button({ label: "Subscribe", type: "submit" });
  });
}
