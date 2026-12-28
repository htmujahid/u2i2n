import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const allowed = [
  "button",
  "button-group",
  "toggle",
  "input",
  "input-group",
  "select",
  "dropdown-menu",
  "popover",
];

const buttonGroup = defineElement({
  key: "button-group",
  label: "Button group",
  group: "Form",
  tags: ["container"],
  props: {
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["horizontal", "vertical"],
    },
  },
  defaultProps: { orientation: "horizontal", style: { width: "fit-content" } },
  canContain: ({ key }) => allowed.includes(key),
});

const buttonGroupSeparator = defineElement({
  key: "button-group-separator",
  label: "Button group separator",
  parent: "button-group",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const buttonGroupText = defineElement({
  key: "button-group-text",
  label: "Button group text",
  parent: "button-group",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Text" },
});

export { buttonGroup, buttonGroupSeparator, buttonGroupText };
