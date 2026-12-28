import { defineElement } from "@/editor/core/index.ts";
import { iconProps } from "../icon-props.ts";

const toggle = defineElement({
  key: "toggle",
  label: "Toggle",
  group: "Form",
  tags: ["button"],
  props: {
    text: { type: "text", label: "Label", group: "Content" },
    ...iconProps,
    pressed: { type: "boolean", label: "Pressed", group: "Properties" },
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "outline"],
    },
    size: { type: "select", label: "Size", group: "Properties", options: ["sm", "default", "lg"] },
  },
  defaultProps: {
    text: "Bookmark",
    startIcon: "bookmark",
    endIcon: "",
    pressed: true,
    variant: "outline",
    size: "default",
    style: { width: "fit-content" },
  },
});

export { toggle };
