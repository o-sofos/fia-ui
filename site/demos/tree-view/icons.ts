import { $, Mut, div, svg, svgPath } from "@fia/core";
import { Button, TreeView } from "@fia/ui";

const Icon = (d: string) => () => {
  svg({ ariaHidden: true, width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });
};
const Folder = Icon("M3 6h6l2 2h10v11H3z");
const Page = Icon("M6 3h8l4 4v14H6zM14 3v4h4");

type Path = "src" | "src/ui" | "src/ui/shell.ts" | "src/main.ts" | "README.md";

export default function Icons() {
  const file = $(Mut<Path | undefined>(undefined));
  return div({ class: "stack" }, () => {
    TreeView({
      label: "Files",
      value: file,
      items: [
        { value: "src", label: "src", icon: Folder, open: true, items: [
          { value: "src/ui", label: "ui", icon: Folder, items: [{ value: "src/ui/shell.ts", label: "shell.ts", icon: Page }] },
          { value: "src/main.ts", label: "main.ts", icon: Page },
        ] },
        { value: "README.md", label: "README.md", icon: Page },
      ],
    });
    Button({ label: "Go to shell.ts", size: "small", variant: "outlined", onclick: () => (file.value = "src/ui/shell.ts") });
  });
}
