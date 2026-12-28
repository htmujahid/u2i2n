import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const card = defineElement({
  key: "card",
  label: "Card",
  group: "Layout",
  tags: ["container"],
  props: {
    size: { type: "select", label: "Size", group: "Properties", options: ["sm", "default"] },
  },
  // Anything placed absolutely inside is measured from here.
  defaultProps: { size: "default", style: { position: "relative" } },
});

const cardHeader = defineElement({
  key: "card-header",
  label: "Card header",
  parent: "card",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const cardTitle = defineElement({
  key: "card-title",
  label: "Card title",
  parent: "card-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Card title" },
});

const cardDescription = defineElement({
  key: "card-description",
  label: "Card description",
  parent: "card-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Card description" },
});

const cardAction = defineElement({
  key: "card-action",
  label: "Card action",
  parent: "card-header",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const cardContent = defineElement({
  key: "card-content",
  label: "Card content",
  parent: "card",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Card content", style: { position: "relative" } },
  canContain: () => true,
});

const cardFooter = defineElement({
  key: "card-footer",
  label: "Card footer",
  parent: "card",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

export { card, cardAction, cardContent, cardDescription, cardFooter, cardHeader, cardTitle };
