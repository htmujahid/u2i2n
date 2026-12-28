import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const combobox = defineElement({
  key: "combobox",
  label: "Combobox",
  group: "Form",
  tags: ["container"],
  props: { open: opens("combobox-content") },
  defaultProps: { open: false },
});

const comboboxInput = defineElement({
  key: "combobox-input",
  label: "Combobox input",
  parent: "combobox",
  tags: ["control"],
  props: { placeholder: { type: "text", label: "Hint", group: "Content" } },
  defaultProps: { placeholder: "Select a framework" },
});

const comboboxContent = defineElement({
  key: "combobox-content",
  label: "Combobox content",
  parent: "combobox",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

// Only there when a search finds nothing.
const comboboxEmpty = defineElement({
  key: "combobox-empty",
  label: "Combobox empty",
  parent: "combobox-content",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "No items found." },
});

const comboboxList = defineElement({
  key: "combobox-list",
  label: "Combobox list",
  parent: "combobox-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const comboboxGroup = defineElement({
  key: "combobox-group",
  label: "Combobox group",
  parent: "combobox-list",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const comboboxLabel = defineElement({
  key: "combobox-label",
  label: "Combobox label",
  parent: "combobox-group",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Label" },
});

const comboboxItem = defineElement({
  key: "combobox-item",
  label: "Combobox item",
  parent: ["combobox-list", "combobox-group"],
  tags: ["button"],
  props: {
    text: textProp,
    selected: { type: "boolean", label: "Selected", group: "Properties" },
  },
  defaultProps: { text: "Item", selected: false },
});

const comboboxSeparator = defineElement({
  key: "combobox-separator",
  label: "Combobox separator",
  parent: "combobox-list",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export {
  combobox,
  comboboxContent,
  comboboxEmpty,
  comboboxGroup,
  comboboxInput,
  comboboxItem,
  comboboxLabel,
  comboboxList,
  comboboxSeparator,
};
