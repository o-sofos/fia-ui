import { $, Mut, batch, div } from "@fia/core";
import { Checkbox } from "@fia/ui";

export default function SelectAll() {
  const photos = $(Mut(true));
  const videos = $(Mut(false));
  return div({ class: "stack" }, () => {
    Checkbox({
      label: "Everything",
      checked: $(() => photos.value && videos.value),
      indeterminate: $(() => photos.value !== videos.value),
      onchange: (checked) =>
        batch(() => {
          photos.value = checked;
          videos.value = checked;
        }),
    });
    Checkbox({ label: "Photos", checked: photos });
    Checkbox({ label: "Videos", checked: videos });
  });
}
