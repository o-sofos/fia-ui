import type { BreadcrumbsProps } from "@fia/ui";
import basic from "../demos/breadcrumbs/basic";
import type { ComponentPage, PropsOf } from "./types";

export const BREADCRUMBS: ComponentPage = {
  slug: "breadcrumbs",
  name: "Breadcrumbs",
  intro: "Where a page is in a site.",
  sections: [
    { id: "basic", title: "Basic breadcrumbs", file: "breadcrumbs/basic", demo: basic, text: "Links to the pages above this one, from the top, and then the name of this one." },
  ],
  props: {
    pages: { type: "{ label: string; href: string }[]", required: true, text: "The pages above this one, from the top." },
    current: { type: "string", required: true, text: "What this page is called." },
    label: { type: "string", initial: "\"Breadcrumbs\"", text: "What the links are, for screen readers." },
  } satisfies PropsOf<BreadcrumbsProps>,
};
