import { div } from "@fia/core";
import { Avatar } from "@fia/ui";

export default function Sizes() {
  return div({ class: "row" }, () => {
    Avatar({ name: "Katherine Johnson", size: "small" });
    Avatar({ name: "Katherine Johnson" });
    Avatar({ name: "Katherine Johnson", size: "large" });
  });
}
