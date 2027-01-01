/** The components, by category, in the order the sidebar and the front page show them. */

import { ACCORDION } from "./accordion";
import { ALERT } from "./alert";
import { AUTOCOMPLETE } from "./autocomplete";
import { AVATAR } from "./avatar";
import { BADGE } from "./badge";
import { BREADCRUMBS } from "./breadcrumbs";
import { BUTTON } from "./button";
import { CARD } from "./card";
import { CHECKBOX } from "./checkbox";
import { CHIP } from "./chip";
import { DIALOG } from "./dialog";
import { DRAWER } from "./drawer";
import { MENU } from "./menu";
import { PAGINATION } from "./pagination";
import { PROGRESS } from "./progress";
import { RADIO_GROUP } from "./radio-group";
import { SELECT } from "./select";
import { SLIDER } from "./slider";
import { SNACKBAR } from "./snackbar";
import { SWITCH } from "./switch";
import { TABLE } from "./table";
import { TABS } from "./tabs";
import { TEXT_FIELD } from "./text-field";
import { TOOLTIP } from "./tooltip";
import type { ComponentPage } from "./types";

export type { ComponentPage, PropDoc, Section } from "./types";

export interface Category {
  readonly id: string;
  readonly title: string;
  readonly components: readonly ComponentPage[];
}

export const CATEGORIES: readonly Category[] = [
  { id: "inputs", title: "Inputs", components: [AUTOCOMPLETE, BUTTON, CHECKBOX, RADIO_GROUP, SELECT, SLIDER, SWITCH, TEXT_FIELD] },
  { id: "data-display", title: "Data display", components: [AVATAR, BADGE, CHIP, TABLE, TOOLTIP] },
  { id: "feedback", title: "Feedback", components: [ALERT, DIALOG, PROGRESS, SNACKBAR] },
  { id: "surfaces", title: "Surfaces", components: [ACCORDION, CARD] },
  { id: "navigation", title: "Navigation", components: [BREADCRUMBS, DRAWER, MENU, PAGINATION, TABS] },
];

export const pageOf = (slug: string): ComponentPage | undefined => CATEGORIES.flatMap((c) => c.components).find((c) => c.slug === slug);
