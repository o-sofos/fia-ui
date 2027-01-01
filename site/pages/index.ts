/** The components, by category, in the order the sidebar and the front page show them. */

import { ACCORDION } from "./accordion";
import { ALERT } from "./alert";
import { APP_BAR } from "./app-bar";
import { AUTOCOMPLETE } from "./autocomplete";
import { AVATAR } from "./avatar";
import { BADGE } from "./badge";
import { BREADCRUMBS } from "./breadcrumbs";
import { BUTTON } from "./button";
import { CARD } from "./card";
import { CHECKBOX } from "./checkbox";
import { CHIP } from "./chip";
import { DIALOG } from "./dialog";
import { DIVIDER } from "./divider";
import { DRAWER } from "./drawer";
import { LINK } from "./link";
import { LIST } from "./list";
import { MENU } from "./menu";
import { NUMBER_FIELD } from "./number-field";
import { PAGINATION } from "./pagination";
import { PROGRESS } from "./progress";
import { RADIO_GROUP } from "./radio-group";
import { SELECT } from "./select";
import { SKELETON } from "./skeleton";
import { SLIDER } from "./slider";
import { SNACKBAR } from "./snackbar";
import { STEPPER } from "./stepper";
import { SWITCH } from "./switch";
import { TABLE } from "./table";
import { TABS } from "./tabs";
import { TEXT_FIELD } from "./text-field";
import { TOGGLE_BUTTON } from "./toggle-button";
import { TOOLTIP } from "./tooltip";
import type { ComponentPage } from "./types";

export type { ComponentPage, PropDoc, Section } from "./types";

export interface Category {
  readonly id: string;
  readonly title: string;
  readonly components: readonly ComponentPage[];
}

export const CATEGORIES: readonly Category[] = [
  { id: "inputs", title: "Inputs", components: [AUTOCOMPLETE, BUTTON, CHECKBOX, NUMBER_FIELD, RADIO_GROUP, SELECT, SLIDER, SWITCH, TEXT_FIELD, TOGGLE_BUTTON] },
  { id: "data-display", title: "Data display", components: [AVATAR, BADGE, CHIP, DIVIDER, LIST, TABLE, TOOLTIP] },
  { id: "feedback", title: "Feedback", components: [ALERT, DIALOG, PROGRESS, SKELETON, SNACKBAR] },
  { id: "surfaces", title: "Surfaces", components: [ACCORDION, APP_BAR, CARD] },
  { id: "navigation", title: "Navigation", components: [BREADCRUMBS, DRAWER, LINK, MENU, PAGINATION, STEPPER, TABS] },
];

export const pageOf = (slug: string): ComponentPage | undefined => CATEGORIES.flatMap((c) => c.components).find((c) => c.slug === slug);
