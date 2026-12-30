/**
 * Accessible UI components for Fia.
 *
 * Call {@link Styles} once on the page, then use the components like any other
 * Fia component:
 *
 * ```ts
 * import { body, main } from "@fia/core";
 * import { Button, Styles } from "@fia/ui";
 *
 * body(() => {
 *   Styles();
 *   main(() => {
 *     Button({ label: "Save", onclick: () => console.log("saved") });
 *   });
 * });
 * ```
 *
 * Your app must have one copy of `@fia/core`. Bun and npm install a second one
 * for this package unless you tell them not to, and then the components land in
 * the wrong place and don't see your app's state. With Bun, add this to
 * `bunfig.toml` and run `bun install` again:
 *
 * ```toml
 * [install]
 * linker = "isolated"
 * ```
 *
 * With npm, put `install-strategy=linked` in `.npmrc`. pnpm needs no setting.
 *
 * @module
 */

export { Styles } from "./styles";
export { Accordion, type AccordionProps } from "./accordion";
export { Alert, type AlertProps, type Severity } from "./alert";
export { Button, type ButtonProps } from "./button";
export { Card, type CardProps } from "./card";
export { Checkbox, type CheckboxLook, type CheckboxProps, type CheckboxState } from "./checkbox";
export { Dialog, type DialogProps } from "./dialog";
export { RadioGroup, type RadioGroupProps } from "./radio-group";
export { Select, type SelectProps } from "./select";
export { Slider, type SliderProps } from "./slider";
export { Switch, type SwitchProps } from "./switch";
export { Tabs, type Tab, type TabsProps } from "./tabs";
export { TextField, type TextFieldProps } from "./text-field";
export type { MessageProps } from "./messages";
export type { Color, Option, Size } from "./types";
