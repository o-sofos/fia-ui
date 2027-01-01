import type { AvatarProps } from "@fia/ui";
import basic from "../demos/avatar/basic";
import sizes from "../demos/avatar/sizes";
import beside from "../demos/avatar/beside";
import type { ComponentPage, PropsOf } from "./types";

export const AVATAR: ComponentPage = {
  slug: "avatar",
  name: "Avatar",
  intro: "A person as a round picture, or the first letters of their name.",
  sections: [
    { id: "basic", title: "Basic avatar", file: "avatar/basic", demo: basic, text: "Without a picture, or when it does not load, the first letters of the name show. The same name always has the same color." },
    { id: "sizes", title: "Sizes", file: "avatar/sizes", demo: sizes, text: "Small, medium and large." },
    { id: "beside", title: "Next to the name", file: "avatar/beside", demo: beside, text: "With `decorative`, screen readers say the name once." },
  ],
  props: {
    name: { type: "string", required: true, text: "Whose it is. It is the picture's text for screen readers." },
    src: { type: "string", text: "The address of a picture." },
    size: { type: "\"small\" | \"medium\" | \"large\"", initial: "\"medium\"", text: "Its size." },
    decorative: { type: "boolean", initial: "false", text: "Whether the name is next to it already." },
  } satisfies PropsOf<AvatarProps>,
};
