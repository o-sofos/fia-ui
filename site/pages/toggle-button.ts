import type { ToggleButtonProps, ToggleGroupProps } from "@fia/ui";
import basic from "../demos/toggle-button/basic";
import icon from "../demos/toggle-button/icon";
import group from "../demos/toggle-button/group";
import groupIcons from "../demos/toggle-button/group-icons";
import type { ComponentPage, PropsOf } from "./types";

export const TOGGLE_BUTTON: ComponentPage = {
  slug: "toggle-button",
  name: "Toggle Button",
  intro: "A button that stays down, or several with one down.",
  sections: [
    { id: "basic", title: "On and off", file: "toggle-button/basic", demo: basic, text: "Press it once to turn it on, and again to turn it off. Its label stays the same: screen readers say whether it is pressed. Put some that belong together in a `group` with a name." },
    { id: "icon", title: "With an icon", file: "toggle-button/icon", demo: icon, text: "The `icon` takes the place of the label, which is still its name for screen readers. A Tooltip can say more." },
    { id: "group", title: "One of several", file: "toggle-button/group", demo: group, text: "`ToggleGroup` is for one choice from a few short ones. It works like radio buttons: the arrow keys choose another." },
    { id: "group-icons", title: "Icons in a group", file: "toggle-button/group-icons", demo: groupIcons, text: "Every option keeps its `label`. `labelHidden` is for a group whose place says what it is for, as in a toolbar." },
  ],
  props: {
    label: { type: "string", required: true, text: "What it turns on. Keep it the same when it is on." },
    pressed: { type: "WritableSignal<boolean>", required: true, text: "Whether it is on." },
    icon: { type: "() => void", text: "Draws an icon in place of the label. Give it `ariaHidden: true`." },
    size: { type: "\"small\" | \"medium\" | \"large\"", initial: "\"medium\"", text: "Its size." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether it can't be pressed." },
  } satisfies PropsOf<ToggleButtonProps>,
  also: [{ name: "ToggleGroup", props: {
    label: { type: "string", required: true, text: "What to choose. Screen readers say it before the options." },
    value: { type: "WritableSignal<T>", required: true, text: "The value of the chosen option." },
    options: { type: "{ value: T; label: string; icon?: () => void; disabled?: boolean }[]", required: true, text: "What there is to choose from." },
    labelHidden: { type: "boolean", initial: "false", text: "Whether the label is for screen readers only." },
    size: { type: "\"small\" | \"medium\" | \"large\"", initial: "\"medium\"", text: "Its size." },
    name: { type: "string", text: "Its name in a form that is sent." },
    disabled: { type: "boolean | Signal<boolean>", initial: "false", text: "Whether none of it can be changed now." },
  } satisfies PropsOf<ToggleGroupProps<string>> }],
};
