import type { TreeItem, TreeViewProps } from "@fia/ui";
import basic from "../demos/tree-view/basic";
import icons from "../demos/tree-view/icons";
import type { ComponentPage, PropsOf } from "./types";

export const TREE_VIEW: ComponentPage = {
  slug: "tree-view",
  name: "Tree View",
  intro: "Things in things.",
  imports: ["TreeView"],
  sections: [
    { id: "basic", title: "Basic tree view", file: "tree-view/basic", demo: basic, text: "A press chooses a line, and opens or closes it when there is something in it. Up and Down move, Right and Left open and close, and Home, End and the first letter of a line jump." },
    { id: "icons", title: "Icons", file: "tree-view/icons", demo: icons, text: "`open` says what is open at first. When the signal changes, the lines above the chosen one open." },
  ],
  props: {
    label: { type: "string", required: true, text: "What is in the tree, for screen readers." },
    value: { type: "WritableSignal<T | undefined>", required: true, text: "The value of the chosen line, or `undefined` while there is none." },
    items: { type: "readonly TreeItem<T>[]", required: true, text: "The lines at the top, with what is in them." },
  } satisfies PropsOf<TreeViewProps<string>>,
  also: [{ name: "TreeItem", props: {
    value: { type: "T", required: true, text: "What the signal holds when it is chosen. Every line has its own." },
    label: { type: "string", required: true, text: "What people read." },
    icon: { type: "() => void", text: "Draws an icon before the label. Screen readers skip it." },
    items: { type: "readonly TreeItem<T>[]", text: "What is in it. With it, the line opens and closes." },
    open: { type: "boolean", initial: "false", text: "Whether it is open at first." },
  } satisfies PropsOf<TreeItem<string>> }],
};
