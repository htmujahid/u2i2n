import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp } from "../part-props.ts";
import { currentProp } from "../current-prop.ts";

const sidebar = defineElement({
  key: "sidebar",
  label: "Sidebar",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: { style: { width: "224px", minHeight: "320px", borderRightWidth: "1px" } },
});

const sidebarHeader = defineElement({
  key: "sidebar-header",
  label: "Sidebar header",
  parent: "sidebar",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const sidebarContent = defineElement({
  key: "sidebar-content",
  label: "Sidebar content",
  parent: "sidebar",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const sidebarFooter = defineElement({
  key: "sidebar-footer",
  label: "Sidebar footer",
  parent: "sidebar",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const sidebarSeparator = defineElement({
  key: "sidebar-separator",
  label: "Sidebar separator",
  parent: ["sidebar", "sidebar-content"],
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const sidebarGroup = defineElement({
  key: "sidebar-group",
  label: "Sidebar group",
  parent: "sidebar-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const sidebarGroupLabel = defineElement({
  key: "sidebar-group-label",
  label: "Sidebar group label",
  parent: "sidebar-group",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Group" },
});

const iconProp = { type: "icon", label: "Icon", group: "Content" } as const;

const sidebarGroupAction = defineElement({
  key: "sidebar-group-action",
  label: "Sidebar group action",
  parent: "sidebar-group",
  tags: ["button"],
  props: { icon: iconProp },
  defaultProps: { icon: "plus" },
});

const sidebarGroupContent = defineElement({
  key: "sidebar-group-content",
  label: "Sidebar group content",
  parent: "sidebar-group",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

// It can also go where there is no group, like in the header.
const sidebarMenu = defineElement({
  key: "sidebar-menu",
  label: "Sidebar menu",
  parent: ["sidebar-group-content", "sidebar-group", "sidebar-header", "sidebar-footer"],
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const sidebarMenuItem = defineElement({
  key: "sidebar-menu-item",
  label: "Sidebar menu item",
  parent: "sidebar-menu",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const sidebarMenuButton = defineElement({
  key: "sidebar-menu-button",
  label: "Sidebar menu button",
  parent: "sidebar-menu-item",
  tags: ["button"],
  props: { text: textProp, ...iconProps, current: currentProp },
  defaultProps: { text: "Page", ...noIcons, current: false },
});

const sidebarMenuAction = defineElement({
  key: "sidebar-menu-action",
  label: "Sidebar menu action",
  parent: "sidebar-menu-item",
  tags: ["button"],
  props: { icon: iconProp },
  defaultProps: { icon: "ellipsis" },
});

const sidebarMenuBadge = defineElement({
  key: "sidebar-menu-badge",
  label: "Sidebar menu badge",
  parent: "sidebar-menu-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "24" },
});

const sidebarMenuSub = defineElement({
  key: "sidebar-menu-sub",
  label: "Sidebar submenu",
  parent: "sidebar-menu-item",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const sidebarMenuSubItem = defineElement({
  key: "sidebar-menu-sub-item",
  label: "Sidebar submenu item",
  parent: "sidebar-menu-sub",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const sidebarMenuSubButton = defineElement({
  key: "sidebar-menu-sub-button",
  label: "Sidebar submenu button",
  parent: "sidebar-menu-sub-item",
  tags: ["button"],
  props: { text: textProp, ...iconProps, current: currentProp },
  defaultProps: { text: "Page", ...noIcons, current: false },
});

export {
  sidebar,
  sidebarContent,
  sidebarFooter,
  sidebarGroup,
  sidebarGroupAction,
  sidebarGroupContent,
  sidebarGroupLabel,
  sidebarHeader,
  sidebarMenu,
  sidebarMenuAction,
  sidebarMenuBadge,
  sidebarMenuButton,
  sidebarMenuItem,
  sidebarMenuSub,
  sidebarMenuSubButton,
  sidebarMenuSubItem,
  sidebarSeparator,
};
