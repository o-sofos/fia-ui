import { div } from "@fia/core";
import { FileField, createFiles } from "@fia/ui";

export default function Basic() {
  const letter = createFiles();
  return div({ class: "stack" }, () => {
    FileField({ label: "Your letter", files: letter, accept: ".pdf", helper: "As a PDF." });
  });
}
