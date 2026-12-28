import { defineElement } from "@/editor/core/index.ts";

const radioGroup = defineElement({
  key: "radio-group",
  label: "Radio group",
  group: "Form",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

// Mostly in a field with its label, inside the group.
const radioGroupItem = defineElement({
  key: "radio-group-item",
  label: "Radio group item",
  parent: ["radio-group", "field"],
  tags: ["control"],
  props: { checked: { type: "boolean", label: "Checked", group: "Properties" } },
  defaultProps: { checked: false },
});

export { radioGroup, radioGroupItem };
