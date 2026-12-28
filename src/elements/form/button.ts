import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";

const button = defineElement({
  key: "button",
  label: "Button",
  group: "Form",
  tags: ["button"],
  props: {
    text: { type: "text", label: "Label", group: "Content" },
    ...iconProps,
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "outline", "secondary", "ghost", "destructive", "link"],
    },
    size: {
      type: "select",
      label: "Size",
      group: "Properties",
      options: ["xs", "sm", "default", "lg"],
    },
  },
  defaultProps: {
    text: "Button",
    ...noIcons,
    variant: "default",
    size: "default",
    // As wide as its label, where a column would stretch it.
    style: { width: "fit-content" },
  },
});

export { button };
