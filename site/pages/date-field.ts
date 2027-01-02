import type { DateFieldProps } from "@fia/ui";
import basic from "../demos/date-field/basic";
import time from "../demos/date-field/time";
import error from "../demos/date-field/error";
import type { ComponentPage, PropsOf } from "./types";

export const DATE_FIELD: ComponentPage = {
  slug: "date-field",
  name: "Date Field",
  intro: "A day, a time, or both.",
  sections: [
    { id: "basic", title: "Basic date field", file: "date-field/basic", demo: basic, text: "The browser's own field: it writes dates the way people are used to, and opens the calendar their device has. The signal holds `2027-04-02`, whatever the field shows. `min` can follow another date." },
    { id: "time", title: "A time", file: "date-field/time", demo: time, text: "`type` makes it a time, or a day with a time." },
    { id: "error", title: "With an error", file: "date-field/error", demo: error, text: "`min` and `max` limit the calendar, not what is typed. Check the value and say in `error` what to change. Dates written like this compare as text." },
  ],
  props: {
    label: { type: "string", required: true, text: "Which day or time it is about. It is the field's name for screen readers." },
    value: { type: "WritableSignal<string>", required: true, text: "The date as `2027-03-31`. Empty while there is none, or only a part of it." },
    type: { type: '"date" | "time" | "datetime-local"', initial: '"date"', text: "Whether it is a day, a time, or both." },
    min: { type: "string | Signal<string>", text: "The first one the calendar offers, written like `value`." },
    max: { type: "string | Signal<string>", text: "The last one the calendar offers, written like `value`." },
    helper: { type: "string", text: "Help that is always below it." },
    error: { type: "string | Signal<string>", text: "What is wrong. Empty while nothing is." },
    autocomplete: { type: '"bday" | "off"', text: "`bday` when it is the user's own birthday: the browser can fill it in." },
    name: { type: "string", text: "Its name in a form that is sent." },
    required: { type: "boolean", initial: "false", text: "Whether it has to be filled in. The label shows a star." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be changed now." },
  } satisfies PropsOf<DateFieldProps>,
};
