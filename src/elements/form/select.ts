import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const select = defineElement({
  key: "select",
  label: "Select",
  group: "Form",
  tags: ["container"],
  props: { open: opens("select-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const selectTrigger = defineElement({
  key: "select-trigger",
  label: "Select trigger",
  parent: "select",
  tags: ["button"],
  props: {
    size: { type: "select", label: "Size", group: "Properties", options: ["sm", "default"] },
  },
  defaultProps: { size: "default", style: { width: "180px" } },
});

const selectValue = defineElement({
  key: "select-value",
  label: "Select value",
  parent: "select-trigger",
  tags: ["text"],
  props: { placeholder: { type: "text", label: "Hint", group: "Content" } },
  defaultProps: { placeholder: "Theme" },
});

const selectContent = defineElement({
  key: "select-content",
  label: "Select content",
  parent: "select",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const selectGroup = defineElement({
  key: "select-group",
  label: "Select group",
  parent: "select-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const selectLabel = defineElement({
  key: "select-label",
  label: "Select label",
  parent: "select-group",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Label" },
});

const selectItem = defineElement({
  key: "select-item",
  label: "Select item",
  parent: ["select-group", "select-content"],
  tags: ["button"],
  props: {
    text: textProp,
    selected: { type: "boolean", label: "Selected", group: "Properties" },
  },
  defaultProps: { text: "Item", selected: false },
});

const selectSeparator = defineElement({
  key: "select-separator",
  label: "Select separator",
  parent: "select-content",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export {
  select,
  selectContent,
  selectGroup,
  selectItem,
  selectLabel,
  selectSeparator,
  selectTrigger,
  selectValue,
};
