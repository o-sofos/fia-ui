import type { AutocompleteProps } from "@fia/ui";
import basic from "../demos/autocomplete/basic";
import error from "../demos/autocomplete/error";
import disabled from "../demos/autocomplete/disabled";
import type { ComponentPage, PropsOf } from "./types";

export const AUTOCOMPLETE: ComponentPage = {
  slug: "autocomplete",
  name: "Autocomplete",
  intro: "A field that finds an option while you type.",
  sections: [
    { id: "basic", title: "Basic autocomplete", file: "autocomplete/basic", demo: basic, text: "For lists that are too long for a Select, up to some hundred options. The arrow keys move in the list, Enter takes the option they are at, or the first match. Accents don't matter: `evora` finds Évora. Only an option can be chosen, so other text goes when the field is left." },
    { id: "error", title: "In a form", file: "autocomplete/error", demo: error, text: "`name` sends the value, not the label. `empty` is what the list says when nothing matches." },
    { id: "disabled", title: "Disabled", file: "autocomplete/disabled", demo: disabled, text: "One option, or the whole field. Say why, or how to change it, in `helper`." },
  ],
  props: {
    label: { type: "string", required: true, text: "What to choose. It is the field's name for screen readers." },
    value: { type: "WritableSignal<T | undefined>", required: true, text: "The value of the chosen option, or `undefined` while none is." },
    options: { type: "Option<T>[] | (() => Option<T>[])", required: true, text: "What there is to choose from: a `value` and a `label`, and maybe `disabled`. With a function or a signal, the list follows what it reads." },
    empty: { type: "string", initial: "\"No matches\"", text: "What the list says when nothing matches." },
    goneLabel: { type: "(text: string) => string", text: "What screen readers say when the field is left and its text was no option. Without it, \"… is not an option\"." },
    helper: { type: "string", text: "Help that is always there." },
    error: { type: "string | Signal<string>", text: "What is wrong, as a sentence. Empty while nothing is." },
    placeholder: { type: "string", text: "An example of what to type. It goes away while typing." },
    inputMode: { type: "\"text\" | \"numeric\" | \"decimal\" | \"tel\" | \"email\" | \"url\" | \"search\"", text: "Which keys a phone shows." },
    enterKeyHint: { type: "\"enter\" | \"done\" | \"go\" | \"next\" | \"previous\" | \"search\" | \"send\"", text: "What the Enter key of a phone says." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether something has to be chosen. The label shows a star: say once in the form what it means." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<AutocompleteProps<string>>,
};
