# @fia/ui

Accessible UI components for [Fia](https://o-sofos.github.io/fia/): Accordion, Alert, App Bar, Autocomplete, Avatar, Badge, Bottom Navigation, Breadcrumbs, Button, Card, Checkbox, Checkbox Group, Chip, Date Field, Dialog, Divider, Drawer, File Field, Link, List, Menu, Number Field, Pagination, Popover, Progress, Radio Group, Rating, Select, Skeleton, Slider, Snackbar, Stepper, Switch, Table, Tabs, Text Field, Timeline, Toggle Button, Tooltip and Tree View.

**[See them all, with live examples](https://o-sofos.github.io/fia-ui/)**

```sh
bunx jsr add @fia/ui
```

It needs `@fia/core` 0.23, and **one copy of it** in your app. Bun and npm install a second copy for this package unless you tell them not to, and then the components land in the wrong place and don't see your app's state. Add the setting once, then install again:

| | |
|---|---|
| Bun, in `bunfig.toml` | `[install]`<br>`linker = "isolated"` |
| npm, in `.npmrc` | `install-strategy=linked` |
| pnpm | Nothing to set |

- **Names are required.** A field without a label or a dialog without a title doesn't compile.
- **Light and dark.** The colors follow your app's `color-scheme`.
- **Nothing to set up.** The styles come with `Styles()`; there is no CSS file to import.
- **Checked in your app too.** The package ships a summary for `fia-analyzer`, so it checks your calls to the components.

```ts
import { $, Mut, body, h1, head, html, main, title } from "@fia/core";
import { Button, Styles, TextField } from "@fia/ui";

const name = $(Mut(""));

html({ lang: "en" }, () => {
  head(() => {
    title("Hello");
    Styles();
  });
  body(() => {
    main(() => {
      h1("Hello");
      TextField({ label: "Your name", value: name, autocomplete: "name" });
      Button({ label: "Save", onclick: () => console.log(name.value) });
    });
  });
});
```

## Colors

Set `color-scheme: light dark` on `:root` to follow the system, or `dark` for dark only. To change a color or the corners, set its property in your own CSS, such as a file you import:

```css
:root {
  --fui-primary: light-dark(#0f766e, #5eead4);
  --fui-primary-strong: light-dark(#115e59, #99f6e4);
  --fui-radius: 4px;
}
```

Text on a filled button has the color `--fui-on`: white in light, nearly black in dark. Keep a contrast of 4.5:1 with it.

## Working on it

`bun install`, then:

| Command | |
|---|---|
| `bun run dev` | The gallery, with hot reload |
| `bun run check` | Types, `fia-analyzer` and tests |
| `bun run build` | The gallery in `dist/`, with an accessibility audit |
| `bun run publish:site` | Builds the gallery and puts it online (the `gh-pages` branch) |
| `bun run components` | Writes `fia-analyzer.components.json`: run it before publishing |
| `bun run check:publish` | What JSR would say |
