import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const navigationMenu = defineElement({
  key: "navigation-menu",
  label: "Navigation menu",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const navigationMenuList = defineElement({
  key: "navigation-menu-list",
  label: "Navigation menu list",
  parent: "navigation-menu",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const navigationMenuItem = defineElement({
  key: "navigation-menu-item",
  label: "Navigation menu item",
  parent: "navigation-menu-list",
  tags: ["container"],
  props: { open: opens("navigation-menu-content") },
  defaultProps: { open: false },
});

const navigationMenuTrigger = defineElement({
  key: "navigation-menu-trigger",
  label: "Navigation menu trigger",
  parent: "navigation-menu-item",
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "Item", ...noIcons },
});

const navigationMenuContent = defineElement({
  key: "navigation-menu-content",
  label: "Navigation menu content",
  parent: "navigation-menu-item",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { width: "176px" } },
  canContain: () => true,
});

// Inside the content, or in an item by itself.
const navigationMenuLink = defineElement({
  key: "navigation-menu-link",
  label: "Navigation menu link",
  parent: ["navigation-menu-item", "navigation-menu-content"],
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "Link", ...noIcons },
});

export {
  navigationMenu,
  navigationMenuContent,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuTrigger,
};
