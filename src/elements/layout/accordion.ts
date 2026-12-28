import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const accordion = defineElement({
  key: "accordion",
  label: "Accordion",
  group: "Layout",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const accordionItem = defineElement({
  key: "accordion-item",
  label: "Accordion item",
  parent: "accordion",
  tags: ["container"],
  props: { open: opens("accordion-content") },
  defaultProps: { open: true },
});

const accordionTrigger = defineElement({
  key: "accordion-trigger",
  label: "Accordion trigger",
  parent: "accordion-item",
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "Section", ...noIcons },
});

const accordionContent = defineElement({
  key: "accordion-content",
  label: "Accordion content",
  parent: "accordion-item",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "What's in this section.", style: { position: "relative" } },
  canContain: () => true,
});

export { accordion, accordionContent, accordionItem, accordionTrigger };
