/** The pictures on the front page's cards: the components themselves, to look at. */

import { $, Mut, div, p } from "@fia/core";
import { Accordion, Alert, Autocomplete, Avatar, Badge, Breadcrumbs, Button, Card, Checkbox, CheckboxGroup, Chip, DateField, Divider, Link, List, ListItem, NumberField, Pagination, Progress, RadioGroup, Rating, Select, Skeleton, Slider, Stepper, Switch, Table, Tabs, TextField, Timeline, TimelineItem, ToggleGroup, TreeView } from "@fia/ui";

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
  "number-field": () => {
    NumberField({ label: "Guests", value: $(Mut<number | undefined>(2)), min: 1, max: 8 });
  },
  "date-field": () => {
    DateField({ label: "Arrival", value: $(Mut("2027-04-02")) });
  },
  rating: () => {
    Rating({ label: "Your stay", value: $(Mut(4)) });
  },
  "checkbox-group": () => {
    CheckboxGroup({ label: "Toppings", value: () => ["cheese"], onchange: () => {}, options: [{ value: "cheese", label: "Cheese" }, { value: "olives", label: "Olives" }] });
  },
  // Files can't be chosen here
  "file-field": () => {
    div({ class: "file-picture" }, () => {
      p("Drop a file here");
    });
  },
  popover: () => {
    div({ class: "popover-picture" }, () => {
      Button({ label: "Filters", size: "small", variant: "outlined", color: "neutral", onclick: () => {} });
      div({ class: "popover-picture-box" }, () => {
        p("Open now");
        p("With a garden");
      });
    });
  },
  timeline: () => {
    div({ class: "timeline-picture" }, () => {
      Timeline({ label: "Parcel" }, () => {
        TimelineItem({ label: "Delivered", color: "success" });
        TimelineItem({ label: "On its way" });
        TimelineItem({ label: "Sent" });
      });
    });
  },
  "tree-view": () => {
    div({ class: "full" }, () => {
      TreeView({ label: "Folders", value: $(Mut<"a" | undefined>("a")), items: [{ value: "src", label: "src", items: [{ value: "a", label: "main.ts" }] }] });
    });
  },
  // A real one is a landmark of the page
  "bottom-navigation": () => {
    div({ class: "bottom-picture" }, () => {
      for (const name of ["Home", "Search", "Saved"]) p(name);
    });
  },
  "toggle-button": () => {
    ToggleGroup({ label: "Show", labelHidden: true, value: $(Mut<"list" | "map">("list")), options: [{ value: "list", label: "List" }, { value: "map", label: "Map" }] });
  },
  divider: () => {
    div({ class: "full" }, () => {
      Divider({ label: "or" });
    });
  },
  list: () => {
    div({ class: "full" }, () => {
      List({ label: "People" }, () => {
        for (const name of ["Ada", "Grace"]) ListItem({ label: name, start: () => Avatar({ name, size: "small", decorative: true }) });
      });
    });
  },
  skeleton: () => {
    div({ class: "full" }, () => {
      Skeleton({ label: "Loading", shape: "list", count: 2 });
    });
  },
  // A real one is a landmark of the page
  "app-bar": () => {
    div({ class: "bar-picture" }, () => {
      p({ class: "bar-picture-title", textContent: "Lamps" });
      p("Shop");
      p("Repairs");
    });
  },
  link: () => {
    div({ class: "in-a-row" }, () => {
      Link({ label: "See all trips", href: "#/link" });
    });
  },
  stepper: () => {
    div({ class: "stepper-picture" }, () => {
      Stepper({ label: "Order", vertical: true, step: 2, steps: [{ label: "Delivery" }, { label: "Payment" }] });
    });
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
