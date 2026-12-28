import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { textProp, variantProp } from "../part-props.ts";
import { openProp } from "../open-prop.ts";

const toast = defineElement({
  key: "toast",
  label: "Toast",
  group: "Overlay",
  tags: ["button"],
  props: {
    text: textProp,
    ...iconProps,
    variant: variantProp,
    open: openProp,
    type: {
      type: "select",
      label: "Type",
      group: "Toast",
      options: ["default", "success", "info", "warning", "error"],
    },
    title: { type: "text", label: "Title", group: "Toast" },
    description: { type: "text", label: "Text", group: "Toast" },
    action: { type: "text", label: "Action", group: "Toast" },
  },
  defaultProps: {
    open: false,
    text: "Show Toast",
    ...noIcons,
    variant: "outline",
    type: "success",
    title: "Changes saved",
    description: "Everyone can see them now.",
    action: "Undo",
    style: { width: "fit-content" },
  },
});

export { toast };
