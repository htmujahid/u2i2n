import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const popover = defineElement({
  key: "popover",
  label: "Popover",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("popover-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const popoverTrigger = defineElement({
  key: "popover-trigger",
  label: "Popover trigger",
  parent: "popover",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Open Popover", ...noIcons, variant: "outline" },
});

const popoverContent = defineElement({
  key: "popover-content",
  label: "Popover content",
  parent: "popover",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "" },
  canContain: () => true,
});

const popoverHeader = defineElement({
  key: "popover-header",
  label: "Popover header",
  parent: "popover-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const popoverTitle = defineElement({
  key: "popover-title",
  label: "Popover title",
  parent: "popover-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Title" },
});

const popoverDescription = defineElement({
  key: "popover-description",
  label: "Popover description",
  parent: "popover-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Description text here." },
});

export { popover, popoverContent, popoverDescription, popoverHeader, popoverTitle, popoverTrigger };
