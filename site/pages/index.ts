/** The components, by category, in the order the sidebar and the front page show them. */

import { ACCORDION } from "./accordion";
import { ALERT } from "./alert";
import { BUTTON } from "./button";
import { CARD } from "./card";
import { CHECKBOX } from "./checkbox";
import { DIALOG } from "./dialog";
import { RADIO_GROUP } from "./radio-group";
import { SELECT } from "./select";
import { SLIDER } from "./slider";
import { SWITCH } from "./switch";
import { TABS } from "./tabs";
import { TEXT_FIELD } from "./text-field";
import type { ComponentPage } from "./types";

export type { ComponentPage, PropDoc, Section } from "./types";

export interface Category {
  readonly id: string;
  readonly title: string;
  readonly components: readonly ComponentPage[];
}

export const CATEGORIES: readonly Category[] = [
  { id: "inputs", title: "Inputs", components: [BUTTON, CHECKBOX, RADIO_GROUP, SELECT, SLIDER, SWITCH, TEXT_FIELD] },
  { id: "feedback", title: "Feedback", components: [ALERT, DIALOG] },
  { id: "surfaces", title: "Surfaces", components: [ACCORDION, CARD] },
  { id: "navigation", title: "Navigation", components: [TABS] },
];

export const pageOf = (slug: string): ComponentPage | undefined => CATEGORIES.flatMap((c) => c.components).find((c) => c.slug === slug);
