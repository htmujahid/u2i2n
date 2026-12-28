import { defineElement } from "@/editor/core/index.ts";

const label = defineElement({
  key: "label",
  label: "Label",
  group: "Form",
  tags: ["text"],
  props: {
    text: { type: "text", label: "Text", group: "Content" },
  },
  defaultProps: { text: "Your name" },
});

export { label };
