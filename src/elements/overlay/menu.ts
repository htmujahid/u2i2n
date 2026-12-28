import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const dropdownMenu = defineElement({
  key: "dropdown-menu",
  label: "Dropdown menu",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("menu-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const dropdownMenuTrigger = defineElement({
  key: "dropdown-menu-trigger",
  label: "Dropdown menu trigger",
  parent: "dropdown-menu",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Open", ...noIcons, variant: "outline" },
});

const contextMenu = defineElement({
  key: "context-menu",
  label: "Context menu",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("menu-content") },
  defaultProps: { open: false },
});

const contextMenuTrigger = defineElement({
  key: "context-menu-trigger",
  label: "Context menu trigger",
  parent: "context-menu",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: {
    text: "Right click here",
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      minHeight: "120px",
      borderTopWidth: "1px",
      borderRightWidth: "1px",
      borderBottomWidth: "1px",
      borderLeftWidth: "1px",
      borderStyle: "dashed",
    },
  },
  canContain: () => true,
});

const menubar = defineElement({
  key: "menubar",
  label: "Menubar",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: { style: { width: "fit-content" } },
});

const menubarMenu = defineElement({
  key: "menubar-menu",
  label: "Menubar menu",
  parent: "menubar",
  tags: ["container"],
  props: { open: opens("menu-content") },
  defaultProps: { open: false },
});

const menubarTrigger = defineElement({
  key: "menubar-trigger",
  label: "Menubar trigger",
  parent: "menubar-menu",
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "Menu", ...noIcons },
});

// The parts of the menu itself are the same in all three.

const menuContent = defineElement({
  key: "menu-content",
  label: "Menu content",
  parent: ["dropdown-menu", "context-menu", "menubar-menu"],
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const contents = ["menu-content", "menu-sub-content"] as const;
const groups = [...contents, "menu-group"] as const;

const menuGroup = defineElement({
  key: "menu-group",
  label: "Menu group",
  parent: contents,
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const menuLabel = defineElement({
  key: "menu-label",
  label: "Menu label",
  parent: "menu-group",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Label" },
});

const menuItem = defineElement({
  key: "menu-item",
  label: "Menu item",
  parent: groups,
  tags: ["button"],
  props: {
    text: textProp,
    ...iconProps,
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "destructive"],
    },
  },
  defaultProps: { text: "Item", ...noIcons, variant: "default" },
});

const menuCheckboxItem = defineElement({
  key: "menu-checkbox-item",
  label: "Menu checkbox item",
  parent: groups,
  tags: ["button"],
  props: {
    text: textProp,
    checked: { type: "boolean", label: "Checked", group: "Properties" },
  },
  defaultProps: { text: "Item", checked: true },
});

const menuRadioGroup = defineElement({
  key: "menu-radio-group",
  label: "Menu radio group",
  parent: groups,
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const menuRadioItem = defineElement({
  key: "menu-radio-item",
  label: "Menu radio item",
  parent: "menu-radio-group",
  tags: ["button"],
  props: {
    text: textProp,
    checked: { type: "boolean", label: "Checked", group: "Properties" },
  },
  defaultProps: { text: "Item", checked: false },
});

const menuShortcut = defineElement({
  key: "menu-shortcut",
  label: "Menu shortcut",
  parent: ["menu-item", "menu-checkbox-item", "menu-radio-item"],
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "⌘K" },
});

const menuSeparator = defineElement({
  key: "menu-separator",
  label: "Menu separator",
  parent: groups,
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const menuSub = defineElement({
  key: "menu-sub",
  label: "Submenu",
  parent: groups,
  tags: ["container"],
  props: { open: opens("menu-sub-content") },
  defaultProps: { open: false },
});

const menuSubTrigger = defineElement({
  key: "menu-sub-trigger",
  label: "Submenu trigger",
  parent: "menu-sub",
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "More", ...noIcons },
});

const menuSubContent = defineElement({
  key: "menu-sub-content",
  label: "Submenu content",
  parent: "menu-sub",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

export {
  contextMenu,
  contextMenuTrigger,
  dropdownMenu,
  dropdownMenuTrigger,
  menubar,
  menubarMenu,
  menubarTrigger,
  menuCheckboxItem,
  menuContent,
  menuGroup,
  menuItem,
  menuLabel,
  menuRadioGroup,
  menuRadioItem,
  menuSeparator,
  menuShortcut,
  menuSub,
  menuSubContent,
  menuSubTrigger,
};
