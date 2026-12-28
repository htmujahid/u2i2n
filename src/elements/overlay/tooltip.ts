import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const tooltip = defineElement({
  key: "tooltip",
  label: "Tooltip",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("tooltip-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const tooltipTrigger = defineElement({
  key: "tooltip-trigger",
  label: "Tooltip trigger",
  parent: "tooltip",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Hover", ...noIcons, variant: "outline" },
});

const tooltipContent = defineElement({
  key: "tooltip-content",
  label: "Tooltip content",
  parent: "tooltip",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Add to library" },
  canContain: () => true,
});

export { tooltip, tooltipContent, tooltipTrigger };
