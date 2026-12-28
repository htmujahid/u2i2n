import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const collapsible = defineElement({
  key: "collapsible",
  label: "Collapsible",
  group: "Layout",
  tags: ["container"],
  props: { open: opens("collapsible-content") },
  defaultProps: { open: true },
  canContain: () => true,
});

const collapsibleTrigger = defineElement({
  key: "collapsible-trigger",
  label: "Collapsible trigger",
  parent: "collapsible",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: {
    text: "Can I use this in my project?",
    ...noIcons,
    endIcon: "chevrons up down",
    variant: "ghost",
    style: { width: "100%", justifyContent: "space-between" },
  },
});

const collapsibleContent = defineElement({
  key: "collapsible-content",
  label: "Collapsible content",
  parent: "collapsible",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: {
    text: "Yes. Free to use for personal and commercial projects.",
    style: { position: "relative" },
  },
  canContain: () => true,
});

export { collapsible, collapsibleContent, collapsibleTrigger };
