import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";

const badge = defineElement({
  key: "badge",
  label: "Badge",
  group: "Display",
  tags: ["label"],
  props: {
    text: { type: "text", label: "Text", group: "Content" },
    ...iconProps,
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "secondary", "outline", "destructive", "ghost"],
    },
  },
  defaultProps: { text: "New", ...noIcons, variant: "default" },
});

export { badge };
