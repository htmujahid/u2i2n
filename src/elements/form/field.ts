import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const field = defineElement({
  key: "field",
  label: "Field",
  group: "Form",
  tags: ["container"],
  props: {
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["vertical", "horizontal", "responsive"],
    },
    invalid: { type: "boolean", label: "Invalid", group: "Properties" },
  },
  defaultProps: { orientation: "vertical", invalid: false },
  canContain: () => true,
});

const fieldContent = defineElement({
  key: "field-content",
  label: "Field content",
  parent: "field",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const fieldLabel = defineElement({
  key: "field-label",
  label: "Field label",
  parent: ["field", "field-content"],
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Label" },
});

const fieldTitle = defineElement({
  key: "field-title",
  label: "Field title",
  parent: ["field", "field-content"],
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Title" },
});

const fieldDescription = defineElement({
  key: "field-description",
  label: "Field description",
  parent: ["field", "field-content", "field-set"],
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Helper text." },
});

const fieldError = defineElement({
  key: "field-error",
  label: "Field error",
  parent: ["field", "field-content"],
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "This isn't right yet." },
});

const fieldGroup = defineElement({
  key: "field-group",
  label: "Field group",
  group: "Form",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const fieldSeparator = defineElement({
  key: "field-separator",
  label: "Field separator",
  parent: "field-group",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const fieldSet = defineElement({
  key: "field-set",
  label: "Field set",
  group: "Form",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const fieldLegend = defineElement({
  key: "field-legend",
  label: "Field legend",
  parent: "field-set",
  tags: ["text"],
  props: {
    text: { type: "text", label: "Text", group: "Content" },
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["legend", "label"],
    },
  },
  defaultProps: { text: "Legend", variant: "legend" },
});

export {
  field,
  fieldContent,
  fieldDescription,
  fieldError,
  fieldGroup,
  fieldLabel,
  fieldLegend,
  fieldSeparator,
  fieldSet,
  fieldTitle,
};
