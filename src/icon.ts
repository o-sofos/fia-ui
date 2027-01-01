import { svg, svgPath } from "@fia/core";

/** A line drawing next to words that say the same: screen readers skip it. */
export const Icon = (d: string): SVGSVGElement =>
  svg({ class: "fui-icon", ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });

/** An × */
export const CLOSE = "M18 6 6 18M6 6l12 12";
