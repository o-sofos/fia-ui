/** The components, by category, in the order the sidebar and the front page show them. */

import { ACCORDION } from "./accordion";
import { ALERT } from "./alert";
import { APP_BAR } from "./app-bar";
import { AUTOCOMPLETE } from "./autocomplete";
import { AVATAR } from "./avatar";
import { BADGE } from "./badge";
import { BOTTOM_NAVIGATION } from "./bottom-navigation";
import { BREADCRUMBS } from "./breadcrumbs";
import { BUTTON } from "./button";
import { CARD } from "./card";
import { CHECKBOX } from "./checkbox";
import { CHECKBOX_GROUP } from "./checkbox-group";
import { CHIP } from "./chip";
import { DATE_FIELD } from "./date-field";
import { DIALOG } from "./dialog";
import { DIVIDER } from "./divider";
import { DRAWER } from "./drawer";
import { FILE_FIELD } from "./file-field";
import { LINK } from "./link";
import { LIST } from "./list";
import { MENU } from "./menu";
import { NUMBER_FIELD } from "./number-field";
import { PAGINATION } from "./pagination";
import { POPOVER } from "./popover";
import { PROGRESS } from "./progress";
import { RADIO_GROUP } from "./radio-group";
import { RATING } from "./rating";
import { SELECT } from "./select";
import { SKELETON } from "./skeleton";
import { SLIDER } from "./slider";
import { SNACKBAR } from "./snackbar";
import { STEPPER } from "./stepper";
import { SWITCH } from "./switch";
import { TABLE } from "./table";
import { TABS } from "./tabs";
import { TEXT_FIELD } from "./text-field";
import { TIMELINE } from "./timeline";
import { TOGGLE_BUTTON } from "./toggle-button";
import { TOOLTIP } from "./tooltip";
import { TREE_VIEW } from "./tree-view";
import type { ComponentPage } from "./types";

export type { ComponentPage, PropDoc, Section } from "./types";

export interface Category {
  readonly id: string;
  readonly title: string;
  readonly components: readonly ComponentPage[];
}

export const CATEGORIES: readonly Category[] = [
  { id: "inputs", title: "Inputs", components: [AUTOCOMPLETE, BUTTON, CHECKBOX, CHECKBOX_GROUP, DATE_FIELD, FILE_FIELD, NUMBER_FIELD, RADIO_GROUP, RATING, SELECT, SLIDER, SWITCH, TEXT_FIELD, TOGGLE_BUTTON] },
  { id: "data-display", title: "Data display", components: [AVATAR, BADGE, CHIP, DIVIDER, LIST, POPOVER, TABLE, TIMELINE, TOOLTIP, TREE_VIEW] },
  { id: "feedback", title: "Feedback", components: [ALERT, DIALOG, PROGRESS, SKELETON, SNACKBAR] },
  { id: "surfaces", title: "Surfaces", components: [ACCORDION, APP_BAR, CARD] },
  { id: "navigation", title: "Navigation", components: [BOTTOM_NAVIGATION, BREADCRUMBS, DRAWER, LINK, MENU, PAGINATION, STEPPER, TABS] },
];

export const pageOf = (slug: string): ComponentPage | undefined => CATEGORIES.flatMap((c) => c.components).find((c) => c.slug === slug);
