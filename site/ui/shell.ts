import { $, Show, a, button, div, header, li, nav, p, span, ul } from "@fia/core";
import { CATEGORIES } from "../pages";
import { Icon, Logo } from "./icons";
import { navOpen, slug, theme, toggleTheme } from "./state";

const DOCS = "https://o-sofos.github.io/fia/";

export function Topbar() {
  return header({ class: "topbar" }, () => {
    button({ class: "icon-btn menu-btn", type: "button", ariaLabel: "Components menu", ariaExpanded: navOpen, onclick: () => (navOpen.value = !navOpen.value) }, () => {
      Icon("menu");
    });
    a({ class: "brand", href: "#/" }, () => {
      Logo();
      span("Fia UI");
    });
    nav({ class: "topnav", ariaLabel: "Main" }, () => {
      a({ href: "#/", class: "active", textContent: "Components" });
      a({ href: DOCS, textContent: "Fia docs" });
    });
    button({ class: "icon-btn theme-btn", type: "button", ariaLabel: $(() => (theme.value === "dark" ? "Switch to light theme" : "Switch to dark theme")), onclick: toggleTheme }, () => {
      Show(() => theme.value === "dark", { then: () => Icon("sun"), else: () => Icon("moon") });
    });
  });
}

const closeNav = (): void => {
  navOpen.value = false;
};

export function Sidebar() {
  const link = (to: string, name: string) =>
    a({ href: `#/${to}`, textContent: name, ariaCurrent: $(() => (slug.value === to ? "page" : undefined)), onclick: closeNav });

  return nav({ class: { sidebar: true, open: navOpen }, ariaLabel: "Components" }, () => {
    ul(() => {
      li(() => {
        link("", "All components");
      });
    });
    for (const category of CATEGORIES) {
      p({ class: "sidebar-title", textContent: category.title });
      ul(() => {
        for (const c of category.components) {
          li(() => {
            link(c.slug, c.name);
          });
        }
      });
    }
  });
}

/** "On this page" */
export function Contents(page: string, headings: readonly { readonly id: string; readonly title: string }[]) {
  return nav({ class: "contents", ariaLabel: "On this page" }, () => {
    p({ class: "contents-title", textContent: "On this page" });
    ul(() => {
      for (const h of headings) {
        li(() => {
          a({ href: `#/${page}#${h.id}`, textContent: h.title });
        });
      }
    });
  });
}

/** What the page with the current content is in: between the sidebar and "On this page" */
export function Columns(children: () => void) {
  return div({ class: "columns" }, () => {
    Sidebar();
    children();
  });
}
