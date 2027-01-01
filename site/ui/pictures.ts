/** The pictures on the front page's cards: the components themselves, to look at. */

import { $, Mut, div, p } from "@fia/core";
import { Accordion, Alert, Autocomplete, Avatar, Badge, Breadcrumbs, Button, Card, Checkbox, Chip, Pagination, Progress, RadioGroup, Select, Slider, Switch, Table, Tabs, TextField } from "@fia/ui";

export const PICTURES: Readonly<Record<string, () => void>> = {
  autocomplete: () => {
    Autocomplete({ label: "City", value: $(Mut<"lis" | undefined>("lis")), options: [{ value: "lis", label: "Lisbon" }] });
  },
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
  avatar: () => {
    div({ class: "in-a-row" }, () => {
      for (const name of ["Ada Lovelace", "Grace Hopper", "Alan Turing"]) Avatar({ name });
    });
  },
  badge: () => {
    Badge({ count: 3, label: (n) => `${n} unread messages` }, () => Button({ label: "Inbox", variant: "outlined", onclick: () => {} }));
  },
  chip: () => {
    div({ class: "in-a-row" }, () => {
      Chip({ label: "Paid", color: "success" });
      Chip({ label: "Vegan", color: "primary", onremove: () => {} });
    });
  },
  progress: () => {
    Progress({ label: "Uploading", value: 60 });
  },
  breadcrumbs: () => {
    Breadcrumbs({ pages: [{ label: "Shop", href: "#/breadcrumbs" }], current: "Lamps" });
  },
  pagination: () => {
    Pagination({ page: $(Mut(2)), pages: 3 });
  },
  table: () => {
    div({ class: "full" }, () => {
      Table({ caption: "Trains", rows: [{ to: "Porto", at: "09:30" }, { to: "Faro", at: "10:02" }], columns: [{ header: "To", cell: (t) => t.to }, { header: "Leaves", cell: (t) => t.at, align: "end" }] });
    });
  },
  // Real ones open over the page, so these are drawn
  tooltip: () => {
    div({ class: "tooltip-picture" }, () => {
      p({ class: "tooltip-picture-text", textContent: "Anyone can see it" });
      Button({ label: "Share", onclick: () => {} });
    });
  },
  snackbar: () => {
    div({ class: "snackbar-picture" }, () => {
      p("Photo deleted.");
      p("Undo");
    });
  },
  drawer: () => {
    div({ class: "drawer-picture" }, () => {
      div({ class: "drawer-picture-panel" }, () => {
        for (const line of ["Inbox", "Sent", "Drafts"]) p(line);
      });
    });
  },
  menu: () => {
    div({ class: "menu-picture" }, () => {
      for (const line of ["Rename", "Copy", "Delete"]) p(line);
    });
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
