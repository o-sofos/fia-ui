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
export { AppBar, type AppBarLink, type AppBarProps } from "./app-bar";
export { Autocomplete, type AutocompleteProps } from "./autocomplete";
export { Avatar, type AvatarProps } from "./avatar";
export { Badge, type BadgeProps } from "./badge";
export { BottomNavigation, type BottomNavigationLink, type BottomNavigationProps } from "./bottom-navigation";
export { Breadcrumbs, type BreadcrumbsProps } from "./breadcrumbs";
export { Button, type ButtonProps } from "./button";
export { Card, type CardProps } from "./card";
export { Checkbox, type CheckboxLook, type CheckboxProps, type CheckboxState } from "./checkbox";
export { CheckboxGroup, type CheckboxGroupProps } from "./checkbox-group";
export { Chip, type ChipProps } from "./chip";
export { DateField, type DateFieldProps } from "./date-field";
export { Dialog, type DialogProps } from "./dialog";
export { Divider, type DividerProps } from "./divider";
export { Drawer, type DrawerProps } from "./drawer";
export { FileField, createFiles, type FileFieldProps, type Files } from "./file-field";
export { Link, type LinkProps } from "./link";
export { List, ListItem, type ListItemAction, type ListItemBase, type ListItemLink, type ListItemProps, type ListItemText, type ListProps } from "./list";
export { Menu, type MenuAction, type MenuItem, type MenuLink, type MenuProps } from "./menu";
export { NumberField, type NumberFieldProps } from "./number-field";
export { Pagination, type PaginationProps } from "./pagination";
export { Popover, type PopoverProps } from "./popover";
export { Progress, type ProgressProps } from "./progress";
export { RadioGroup, type RadioGroupProps } from "./radio-group";
export { Rating, Stars, type RatingProps, type StarsProps } from "./rating";
export { Select, type SelectProps } from "./select";
export { Skeleton, type SkeletonProps } from "./skeleton";
export { Slider, type SliderProps } from "./slider";
export { Snackbar, type SnackbarProps } from "./snackbar";
export { Stepper, type StepperProps } from "./stepper";
export { Switch, type SwitchProps } from "./switch";
export { Table, type CellContent, type Column, type TableProps } from "./table";
export { Tabs, type Tab, type TabsProps } from "./tabs";
export { TextField, type TextFieldProps } from "./text-field";
export { Timeline, TimelineItem, type TimelineItemProps, type TimelineProps } from "./timeline";
export { ToggleButton, ToggleGroup, type ToggleButtonProps, type ToggleGroupProps, type ToggleOption } from "./toggle-button";
export { Tooltip, type TooltipControl, type TooltipProps } from "./tooltip";
export { TreeView, type TreeItem, type TreeViewProps } from "./tree-view";
export type { MessageProps } from "./messages";
export type { Color, KeyboardProps, Option, Size } from "./types";
