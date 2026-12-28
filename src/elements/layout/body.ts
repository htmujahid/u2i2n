import { defineElement } from "@/editor/core/index.ts";

// The root of every page.
const body = defineElement({
  key: "body",
  label: "Body",
  tags: ["page"],
  props: {
    title: { type: "text", label: "Name", group: "Page", placeholder: "Untitled page" },
  },
  defaultProps: { title: "" },
  canContain: () => true,
});

export { body };
