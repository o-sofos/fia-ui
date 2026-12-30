import { $e, Each, a, body, h1, head, html, link, main, meta, p, query, root, script, title } from "@fia/core";
import { Styles } from "@fia/ui";
import { pageOf } from "./pages";
import { ComponentView } from "./ui/component-page";
import { Gallery } from "./ui/gallery";
import { Columns, Topbar } from "./ui/shell";
import { THEME_SCRIPT, route, slug, start } from "./ui/state";
import "./style.css";

if (import.meta.hot) {
  void import("@fia/core/dev").then(({ enableDiagnostics }) => enableDiagnostics());
}

/** In the page itself, so that it is right wherever the site is served from */
const FAVICON = `data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22 fill=%22none%22%3E%3Ctitle%3EFia%3C/title%3E%3Cdefs%3E%3ClinearGradient id=%22fia-gradient%22 gradientUnits=%22userSpaceOnUse%22 x1=%2256%22 y1=%2240%22 x2=%22200%22 y2=%22216%22%3E%3Cstop offset=%220%22 stop-color=%22%236366f1%22 /%3E%3Cstop offset=%221%22 stop-color=%22%2314b8a6%22 /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M170 56H78V200M78 128H142%22 stroke=%22url(%23fia-gradient)%22 stroke-width=%2228%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 /%3E%3Ccircle cx=%22170%22 cy=%2256%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%22142%22 cy=%22128%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%2278%22 cy=%22200%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3C/svg%3E`;

function NotFound() {
  main({ class: "page" }, () => {
    h1("Page not found");
    p(() => {
      a("#/", "See all components");
    });
  });
}

html({ lang: "en" }, () => {
  head(() => {
    title("Components · Fia UI");
    meta({ name: "description", content: "Accessible UI components for Fia, with live examples and their code." });
    link({ rel: "icon", type: "image/svg+xml", href: FAVICON });
    script(THEME_SCRIPT);
    Styles();
  });
  body(() => {
    Topbar();
    Columns(() => {
      // Keyed by page: going to another one takes the old one down
      Each(
        () => [slug.value],
        (now) => {
          const page = pageOf(now);
          if (now === "") Gallery();
          else if (page) ComponentView(page);
          else NotFound();
        },
      );
    });
  });
});

root(() => {
  start();
  // To the heading the address names, or the top of the page
  $e(() => {
    const { anchor } = route.value;
    requestAnimationFrame(() => {
      const target = anchor === "" ? undefined : query(`#${CSS.escape(anchor)}`);
      if (target?.ok) target.value.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  });
});
