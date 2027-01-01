import { $, Mut, Show, div, onCleanup } from "@fia/core";
import { Avatar, Button, List, ListItem, Skeleton } from "@fia/ui";

export default function Load() {
  const loading = $(Mut(false));
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));
  return div({ class: "stack" }, () => {
    Button({
      label: "Load again",
      variant: "outlined",
      onclick: () => {
        clearTimeout(timer);
        loading.value = true;
        timer = setTimeout(() => (loading.value = false), 2500);
      },
    });
    Show(loading, {
      then: () => Skeleton({ label: "Loading the people", shape: "list", count: 2 }),
      else: () =>
        List({ label: "People" }, () => {
          for (const name of ["Ada Lovelace", "Grace Hopper"]) {
            ListItem({ label: name, text: "Online", start: () => Avatar({ name, decorative: true }) });
          }
        }),
    });
  });
}
