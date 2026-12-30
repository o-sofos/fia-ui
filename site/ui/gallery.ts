import { a, div, h1, h2, h3, li, main, p, section, ul } from "@fia/core";
import { CATEGORIES, type ComponentPage } from "../pages";
import { Contents } from "./shell";
import { PICTURES } from "./pictures";

function Card(c: ComponentPage) {
  return li({ class: "card" }, () => {
    // A picture: nothing in it can be reached or read
    div({ class: "card-picture", inert: true, ariaHidden: true }, () => {
      PICTURES[c.slug]?.();
    });
    h3(() => {
      a({ href: `#/${c.slug}`, textContent: c.name });
    });
  });
}

export function Gallery() {
  main({ class: "page" }, () => {
    h1("Components");
    p({ class: "intro", textContent: "Every Fia UI component. Each one works with a keyboard and a screen reader, in light and dark." });
    for (const category of CATEGORIES) {
      section(() => {
        h2({ id: category.id, textContent: category.title });
        ul({ class: "cards" }, () => {
          for (const c of category.components) Card(c);
        });
      });
    }
  });
  Contents("", CATEGORIES);
}
