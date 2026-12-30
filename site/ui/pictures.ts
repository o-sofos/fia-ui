/** The pictures on the front page's cards: the components themselves, to look at. */

import { $, Mut, div, p } from "@fia/core";
import { Accordion, Alert, Button, Card, Checkbox, RadioGroup, Select, Slider, Switch, Tabs, TextField } from "@fia/ui";

export const PICTURES: Readonly<Record<string, () => void>> = {
  button: () => {
    Button({ label: "Save", onclick: () => {} });
  },
  checkbox: () => {
    div({ class: "pair" }, () => {
      Checkbox({ label: "News", checked: $(Mut(true)) });
      Checkbox({ label: "Offers", checked: $(Mut(false)) });
    });
  },
  "radio-group": () => {
    RadioGroup({ label: "Plan", value: $(Mut<"free" | "team">("team")), options: [{ value: "free", label: "Free" }, { value: "team", label: "Team" }] });
  },
  select: () => {
    Select({ label: "Month", value: $(Mut<"july">("july")), options: [{ value: "july", label: "July" }] });
  },
  slider: () => {
    Slider({ label: "Volume", value: $(Mut(60)) });
  },
  switch: () => {
    div({ class: "pair" }, () => {
      Switch({ label: "Sound", checked: $(Mut(true)) });
      Switch({ label: "Alarm", checked: $(Mut(false)) });
    });
  },
  "text-field": () => {
    TextField({ label: "Your name", value: $(Mut("Ada")), autocomplete: "name" });
  },
  alert: () => {
    Alert({ severity: "success", text: "Changes saved." });
    Alert({ severity: "error", text: "Payment failed." });
  },
  // A real one opens over the page, so this one is drawn
  dialog: () => {
    div({ class: "dialog-picture" }, () => {
      p({ class: "dialog-picture-title", textContent: "Delete it?" });
      Button({ label: "Delete", size: "small", color: "error", onclick: () => {} });
    });
  },
  accordion: () => {
    div({ class: "full" }, () => {
      Accordion({ title: "Monday", open: true }, () => {
        p("The river.");
      });
      Accordion({ title: "Tuesday" }, () => {
        p("The castle.");
      });
    });
  },
  card: () => {
    Card({ title: "Dunes", level: 4, media: () => div({ class: "media-picture" }) }, () => {
      p("Two days.");
    });
  },
  tabs: () => {
    Tabs({
      label: "About this lamp",
      value: $(Mut<"details" | "reviews">("details")),
      tabs: [
        { value: "details", label: "Details", content: () => void p("Oak and brass.") },
        { value: "reviews", label: "Reviews", content: () => void p("4.6 out of 5.") },
      ],
    });
  },
};
