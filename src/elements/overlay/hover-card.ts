import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const hoverCard = defineElement({
  key: "hover-card",
  label: "Hover card",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("hover-card-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const hoverCardTrigger = defineElement({
  key: "hover-card-trigger",
  label: "Hover card trigger",
  parent: "hover-card",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Hover", ...noIcons, variant: "link" },
});

const hoverCardContent = defineElement({
  key: "hover-card-content",
  label: "Hover card content",
  parent: "hover-card",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "The React Framework – created and maintained by @vercel." },
  canContain: () => true,
});

export { hoverCard, hoverCardContent, hoverCardTrigger };
