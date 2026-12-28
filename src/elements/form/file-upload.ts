import { defineElement } from "@/editor/core/index.ts";

const fileUpload = defineElement({
  key: "file-upload",
  label: "File upload",
  group: "Form",
  tags: ["control"],
  props: {
    title: { type: "text", label: "Title", group: "Content" },
    description: { type: "text", label: "Text", group: "Content" },
    button: { type: "text", label: "Button", group: "Content" },
  },
  defaultProps: {
    title: "Drop files here",
    description: "PNG or PDF, up to 10 MB",
    button: "Browse files",
  },
});

export { fileUpload };
