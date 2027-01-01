import { $, Mut, Show, button, code, div, h1, h2, main, p, section, span, table, tbody, td, th, thead, tr } from "@fia/core";
import type { ComponentPage, PropDoc, Section } from "../pages";
import { demoSources } from "../sources" with { type: "macro" };
import { Code, CopyButton } from "./code";
import { Contents } from "./shell";

const SOURCES = demoSources();

/** A paragraph, with `code` where the text has backticks */
function Text(text: string) {
  return p(() => {
    text.split("`").forEach((part, i) => {
      if (i % 2 === 1) code(part);
      else span(part);
    });
  });
}

/** The component running, with its code one press away */
function Demo(s: Section) {
  const open = $(Mut(false));
  const source = SOURCES[s.file] ?? "";
  return div({ class: "demo" }, () => {
    div({ class: "demo-preview" }, () => {
      s.demo();
    });
    div({ class: "demo-bar" }, () => {
      button({ type: "button", class: "demo-btn", ariaExpanded: open, textContent: $(() => (open.value ? "Hide code" : "Show code")), onclick: () => (open.value = !open.value) });
      CopyButton(source);
    });
    Show(open, () => Code(source, `Code of ${s.title}`));
  });
}

function Props(props: Readonly<Record<string, PropDoc>>) {
  return div({ class: "table", tabIndex: 0, role: "group", ariaLabel: "Props" }, () => {
    table(() => {
      thead(() => {
        tr(() => {
          for (const name of ["Name", "Type", "Default", "What it does"]) th({ scope: "col", textContent: name });
        });
      });
      tbody(() => {
        for (const [name, prop] of Object.entries(props)) {
          tr(() => {
            th({ scope: "row" }, () => {
              code(name);
              if (prop.required) span({ class: "required", textContent: "required" });
            });
            td(() => {
              code(prop.type);
            });
            td(() => {
              if (prop.initial) code(prop.initial);
              else span({ class: "none", textContent: "none" });
            });
            td(() => {
              Text(prop.text);
            });
          });
        }
      });
    });
  });
}

export function ComponentView(page: ComponentPage) {
  main({ class: "page" }, () => {
    h1(page.name);
    p({ class: "intro", textContent: page.intro });
    Code(`import { ${page.name.replace(" ", "")} } from "@fia/ui";`, "Import");
    for (const s of page.sections) {
      section(() => {
        h2({ id: s.id, textContent: s.title });
        Text(s.text);
        Demo(s);
      });
    }
    section(() => {
      h2({ id: "props", textContent: "Props" });
      Props(page.props);
    });
  });
  Contents(page.slug, [...page.sections, { id: "props", title: "Props" }]);
}
