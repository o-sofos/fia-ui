import { div } from "@fia/core";
import { Avatar } from "@fia/ui";

const PICTURE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23c7d2fe'/%3E%3Ccircle cx='40' cy='31' r='15' fill='%234338ca'/%3E%3Cpath d='M10 80a30 28 0 0 1 60 0Z' fill='%234338ca'/%3E%3C/svg%3E";

export default function Basic() {
  return div({ class: "row" }, () => {
    Avatar({ name: "Ada Lovelace", src: PICTURE });
    Avatar({ name: "Grace Hopper" });
    Avatar({ name: "Alan Turing", src: "/no-such-picture.jpg" });
  });
}
