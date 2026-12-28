import { defineElement } from "@/editor/core/index.ts";

const checkbox = defineElement({
  key: "checkbox",
  label: "Checkbox",
  group: "Form",
  tags: ["control"],
  props: { checked: { type: "boolean", label: "Checked", group: "Properties" } },
  defaultProps: { checked: true },
});

export { checkbox };
