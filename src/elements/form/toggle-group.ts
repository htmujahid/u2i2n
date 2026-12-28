import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { textProp } from "../part-props.ts";

const toggleGroup = defineElement({
  key: "toggle-group",
  label: "Toggle group",
  group: "Form",
  tags: ["container"],
  props: {
    multiple: { type: "select", label: "Picks", group: "Properties", options: ["one", "several"] },
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "outline"],
    },
    size: { type: "select", label: "Size", group: "Properties", options: ["sm", "default", "lg"] },
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["horizontal", "vertical"],
    },
  },
  defaultProps: {
    multiple: "one",
    variant: "outline",
    size: "default",
    orientation: "horizontal",
  },
});

const toggleGroupItem = defineElement({
  key: "toggle-group-item",
  label: "Toggle group item",
  parent: "toggle-group",
  tags: ["button"],
  props: {
    text: textProp,
    ...iconProps,
    pressed: { type: "boolean", label: "Pressed", group: "Properties" },
  },
  defaultProps: { text: "Item", ...noIcons, pressed: false },
});

export { toggleGroup, toggleGroupItem };
