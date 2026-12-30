import { svg, svgCircle, svgDefs, svgLinearGradient, svgPath, svgStop } from "@fia/core";

const PATHS = {
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
  moon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",
  menu: "M3 6h18M3 12h18M3 18h18",
} as const;

/** A 24×24 line icon. Decoration: the button around it carries the name. */
export function Icon(name: keyof typeof PATHS) {
  return svg({ ariaHidden: true, width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d: PATHS[name] });
  });
}

/** Fia's logo: an F built from a signal graph */
export function Logo() {
  const paint = "url(#logo-paint)";
  return svg({ ariaHidden: true, width: 26, height: 26, viewBox: "0 0 256 256", fill: "none" }, () => {
    svgDefs(() => {
      svgLinearGradient({ id: "logo-paint", gradientUnits: "userSpaceOnUse", x1: 56, y1: 40, x2: 200, y2: 216 }, () => {
        svgStop({ offset: "0", stopColor: "#6366f1" });
        svgStop({ offset: "1", stopColor: "#14b8a6" });
      });
    });
    svgPath({ d: "M170 56H78V200M78 128H142", stroke: paint, strokeWidth: 28, strokeLinecap: "round", strokeLinejoin: "round" });
    svgCircle({ cx: 170, cy: 56, r: 22, fill: paint });
    svgCircle({ cx: 142, cy: 128, r: 22, fill: paint });
    svgCircle({ cx: 78, cy: 200, r: 22, fill: paint });
  });
}
