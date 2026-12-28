import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const drawer = defineElement({
  key: "drawer",
  label: "Drawer",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("drawer-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const drawerTrigger = defineElement({
  key: "drawer-trigger",
  label: "Drawer trigger",
  parent: "drawer",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Open", ...noIcons, variant: "outline" },
});

const drawerContent = defineElement({
  key: "drawer-content",
  label: "Drawer content",
  parent: "drawer",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "" },
  canContain: () => true,
});

const drawerHeader = defineElement({
  key: "drawer-header",
  label: "Drawer header",
  parent: "drawer-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const drawerTitle = defineElement({
  key: "drawer-title",
  label: "Drawer title",
  parent: "drawer-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Are you absolutely sure?" },
});

const drawerDescription = defineElement({
  key: "drawer-description",
  label: "Drawer description",
  parent: "drawer-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "This action cannot be undone." },
});

const drawerFooter = defineElement({
  key: "drawer-footer",
  label: "Drawer footer",
  parent: "drawer-content",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const drawerClose = defineElement({
  key: "drawer-close",
  label: "Drawer close",
  parent: "drawer-footer",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Cancel", ...noIcons, variant: "outline" },
});

export {
  drawer,
  drawerClose,
  drawerContent,
  drawerDescription,
  drawerFooter,
  drawerHeader,
  drawerTitle,
  drawerTrigger,
};
