import { defineElement } from "@/editor/core/index.ts";

const quote = defineElement({
  key: "quote",
  label: "Quote",
  group: "Basic",
  tags: ["text"],
  props: {
    text: { type: "textarea", label: "Quote", group: "Content" },
    author: { type: "text", label: "Author", group: "Content" },
  },
  defaultProps: { text: "It saved our team hours every week.", author: "Sofia Davis" },
});

export { quote };
