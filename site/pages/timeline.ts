import type { TimelineItemProps, TimelineProps } from "@fia/ui";
import basic from "../demos/timeline/basic";
import icons from "../demos/timeline/icons";
import type { ComponentPage, PropsOf } from "./types";

export const TIMELINE: ComponentPage = {
  slug: "timeline",
  name: "Timeline",
  intro: "What happened, one after the other.",
  sections: [
    { id: "basic", title: "Basic timeline", file: "timeline/basic", demo: basic, text: "A `TimelineItem` for each thing that happened. `dateTime` is the time for machines. For steps someone still has to take, use a Stepper." },
    { id: "icons", title: "Icons and more", file: "timeline/icons", demo: icons, text: "An icon goes in the dot. What the second argument draws is below the words." },
  ],
  props: {
    label: { type: "string", text: "What happened, for screen readers. Not needed right below a heading that says it." },
  } satisfies PropsOf<TimelineProps>,
  also: [{ name: "TimelineItem", props: {
    label: { type: "string", required: true, text: "What happened." },
    time: { type: "string", text: "When, as people read it." },
    dateTime: { type: "string", text: "The same for machines: `2027-03-31T09:30`." },
    text: { type: "string", text: "More about it." },
    icon: { type: "() => void", text: "Draws an icon in the dot. Screen readers skip it." },
    color: { type: "Color", initial: '"neutral"', text: "The dot's color. Say the same in words." },
  } satisfies PropsOf<TimelineItemProps> }],
};
