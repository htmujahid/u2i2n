import { defineElement } from "@/editor/core/index.ts";

const heading = defineElement({
  key: "heading",
  label: "Heading",
  group: "Basic",
  tags: ["text"],
  props: {
    text: { type: "text", label: "Text", group: "Content" },
    level: { type: "select", label: "Level", group: "Content", options: ["h1", "h2", "h3", "h4"] },
  },
  defaultProps: { text: "Heading", level: "h2" },
});

export { heading };
