import { $, $e, Each, Mut, batch, button, div, input, label, li, onCleanup, span, ul, type MaybeSignal } from "@fia/core";
import { CLOSE, Icon } from "./icon";
import { newId } from "./ids";
import { Messages, describedBy, invalid, type MessageProps } from "./messages";

/** Files someone chose, from {@link createFiles}. */
export interface Files {
  /** The files. What reads them in a binding follows them. */
  readonly all: readonly File[];
  /** Puts others in their place: `set([])` when they are sent. */
  readonly set: (files: readonly File[]) => void;
}

/**
 * Holds the files of a {@link FileField}. Keep them here and not in a store of
 * your own: a store wraps what is in it, and a wrapped `File` can't be read or sent.
 *
 * @returns what holds them, without any at first
 *
 * @example
 * ```ts
 * const photos = createFiles();
 * p($(() => `${photos.all.length} photos`));
 * ```
 */
export function createFiles(): Files {
  let held: readonly File[] = [];
  const changes = $(Mut(0));
  return {
    get all() {
      void changes.value;
      return held;
    },
    set: (files) => {
      held = [...files];
      changes.value = changes.peek() + 1;
    },
  };
}

/** What {@link FileField} takes. */
export interface FileFieldProps extends MessageProps {
  /** What to choose: "Photos of the damage". It is part of the field's name for screen readers. */
  readonly label: string;
  /** What holds the chosen files, from `createFiles()`. */
  readonly files: Files;
  /** Which files the window shows at first: `"image/*"`, `".pdf,.docx"`. It doesn't check them: other files can still be chosen. */
  readonly accept?: string;
  /** Whether it takes more than one. The next ones are added to those that are there. */
  readonly multiple?: boolean;
  /** What is written in the box. Default: "Choose a file or drop it here", or the same for several. */
  readonly chooseLabel?: string;
  /** What the button that takes a file away is called. Default ``(name) => `Remove ${name}` ``. */
  readonly removeLabel?: (name: string) => string;
  /** Its name in a form that is sent. */
  readonly name?: string;
  /** Whether there has to be one. The label shows a star. */
  readonly required?: boolean;
  /** Whether it can't be changed now. */
  readonly disabled?: MaybeSignal<boolean>;
}

const same = (a: File, b: File): boolean => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

const UNITS = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;
/** "1.4 MB", as the reader's language writes it */
const size = (bytes: number): string => {
  const step = bytes < 1000 ? 0 : Math.min(Math.floor(Math.log10(bytes) / 3), UNITS.length - 1);
  return new Intl.NumberFormat(undefined, { style: "unit", unit: UNITS[step] ?? "byte", unitDisplay: step === 0 ? "long" : "short", maximumFractionDigits: 1 }).format(bytes / 1000 ** step);
};

/**
 * Files from someone's device: chosen in a window, or dropped on the box. It
 * lists them below, each with a button that takes it away.
 *
 * @param props - what to choose, and what holds the files
 * @returns the element around the label, the box and the list
 *
 * @example
 * ```ts
 * const photos = createFiles();
 * FileField({ label: "Photos", files: photos, accept: "image/*", multiple: true });
 * ```
 */
export function FileField(props: FileFieldProps): HTMLDivElement {
  const { files, accept, multiple = false, chooseLabel = multiple ? "Choose files or drop them here" : "Choose a file or drop it here", removeLabel = (name) => `Remove ${name}`, name, required = false, disabled = false } = props;
  const id = newId("files");
  /** What a press or a drop came to */
  const went = $(Mut(""));
  return div({ class: "fui-field" }, () => {
    label({ id: `${id}-label`, class: "fui-label", htmlFor: id }, () => {
      span(props.label);
      if (required) span({ class: "fui-star", ariaHidden: true, textContent: " *" });
    });
    let field: HTMLInputElement | undefined;
    const buttons = new Map<File, HTMLButtonElement>();
    /** The browser's field has the same files, for a form that is sent and for `required` */
    const show = (): void => {
      if (!field) return;
      const all = new DataTransfer();
      for (const file of files.all) all.items.add(file);
      field.files = all.files;
    };
    div({ class: "fui-drop" }, () => {
      Icon("M12 16V4m-5 5 5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3");
      span({ id: `${id}-choose`, textContent: chooseLabel });
      // Over all of the box, and not to be seen: a press opens the browser's window, and a drop lands in it
      field = input({
        type: "file",
        id,
        class: "fui-drop-field",
        multiple,
        required,
        disabled,
        ariaLabelledBy: `${id}-label ${id}-choose`,
        ariaInvalid: invalid(props),
        ariaDescribedBy: describedBy(id, props),
        ...(accept === undefined ? {} : { accept }),
        ...(name === undefined ? {} : { name }),
        onchange: (e) => {
          const had = files.all;
          const added = Array.from(e.currentTarget.files ?? []).filter((file) => !had.some((other) => same(file, other)));
          if (added.length > 0) {
            batch(() => {
              files.set(multiple ? [...had, ...added] : added.slice(0, 1));
              went.value = added.map((file) => file.name).join(", ");
            });
          }
          // Also when the window was closed without choosing, which empties the field in some browsers
          show();
        },
      });
    });
    $e(show);
    ul({ class: "fui-files", ariaLabelledBy: `${id}-label`, hidden: $(() => files.all.length === 0) }, () => {
      Each(() => files.all, (file) => {
        li({ class: "fui-file" }, () => {
          span({ class: "fui-file-name", textContent: file.name });
          span({ class: "fui-file-size", textContent: size(file.size) });
          buttons.set(file, button({
            type: "button",
            class: "fui-close",
            ariaLabel: removeLabel(file.name),
            disabled,
            onclick: () => {
              const at = files.all.indexOf(file);
              const rest = files.all.filter((other) => other !== file);
              files.set(rest);
              went.value = "";
              // This button is gone: on to the next one, the one before, or the field
              const next = rest[at] ?? rest[at - 1];
              (next === undefined ? field : buttons.get(next))?.focus();
            },
          }, () => {
            Icon(CLOSE);
          }));
          onCleanup(() => buttons.delete(file));
        });
      });
    });
    span({ class: "fui-hidden", role: "status", textContent: went });
    Messages(id, props);
  });
}
