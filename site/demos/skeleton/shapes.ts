import { div } from "@fia/core";
import { Skeleton } from "@fia/ui";

export default function Shapes() {
  return div({ class: "tiles" }, () => {
    Skeleton({ label: "Loading the article" });
    Skeleton({ label: "Loading the people", shape: "list" });
    Skeleton({ label: "Loading the trip", shape: "card", count: 2 });
    Skeleton({ label: "Loading the map", shape: "picture" });
  });
}
