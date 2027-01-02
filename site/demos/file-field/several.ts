import { $, Mut, div, p } from "@fia/core";
import { Button, FileField, createFiles } from "@fia/ui";

const MOST = 5_000_000;

export default function Several() {
  const photos = createFiles();
  const sent = $(Mut(""));
  const error = $(() => {
    const other = photos.all.find((file) => !file.type.startsWith("image/"));
    if (other) return `${other.name} isn't a picture. Take it away.`;
    const big = photos.all.find((file) => file.size > MOST);
    return big ? `${big.name} is larger than 5 MB. Take it away.` : "";
  });
  const send = () => {
    // Here it would go to your server, in a FormData
    sent.value = `Photos sent: ${photos.all.length}`;
    photos.set([]);
  };
  return div({ class: "stack" }, () => {
    FileField({ label: "Photos", files: photos, accept: "image/*", multiple: true, error, helper: "5 MB each at most." });
    Button({ label: "Send", disabled: $(() => photos.all.length === 0 || error.value !== ""), onclick: send });
    p({ role: "status", textContent: sent });
  });
}
