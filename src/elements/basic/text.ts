import { defineElement } from "@/editor/core/index.ts";

const text = defineElement({
  key: "text",
  label: "Text",
  group: "Basic",
  tags: ["text"],
  props: {
    text: { type: "textarea", label: "Text", group: "Content" },
  },
  defaultProps: { text: "This is a paragraph of text." },
});

export { text };
