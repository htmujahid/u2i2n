import { defineElement } from "@/editor/core/index.ts";

const switchField = defineElement({
  key: "switch",
  label: "Switch",
  group: "Form",
  tags: ["control"],
  props: { checked: { type: "boolean", label: "On", group: "Properties" } },
  defaultProps: { checked: true },
});

export { switchField };
