import type { FileFieldProps } from "@fia/ui";
import basic from "../demos/file-field/basic";
import several from "../demos/file-field/several";
import type { ComponentPage, PropsOf } from "./types";

export const FILE_FIELD: ComponentPage = {
  slug: "file-field",
  name: "File Field",
  intro: "Files from someone's device.",
  imports: ["FileField", "createFiles"],
  sections: [
    { id: "basic", title: "One file", file: "file-field/basic", demo: basic, text: "A press on the box opens the browser's window, and a file can be dropped on it. `createFiles()` holds what was chosen. Don't keep files in a store of your own: it wraps them, and a wrapped file can't be read or sent." },
    { id: "several", title: "Several files", file: "file-field/several", demo: several, text: "With `multiple`, the next ones are added. `accept` only says what the window shows at first, so check the files yourself, here and on your server." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to choose. It is part of the field's name for screen readers." },
    files: { type: "Files", required: true, text: "What holds the chosen files, from `createFiles()`: `files.all` reads them, and `files.set([])` empties it." },
    accept: { type: "string", text: "Which files the window shows at first: `image/*`, `.pdf,.docx`. It doesn't check them." },
    multiple: { type: "boolean", initial: "false", text: "Whether it takes more than one." },
    chooseLabel: { type: "string", initial: "Choose a file or drop it here", text: "What is written in the box." },
    removeLabel: { type: "(name: string) => string", initial: "Remove photo.jpg", text: "What the button that takes a file away is called." },
    helper: { type: "string", text: "Help that is always below it." },
    error: { type: "string | Signal<string>", text: "What is wrong. Empty while nothing is." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether there has to be one. The label shows a star." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<FileFieldProps>,
};
