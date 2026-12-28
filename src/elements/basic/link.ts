import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";

const link = defineElement({
  key: "link",
  label: "Link",
  group: "Basic",
  tags: ["text"],
  props: {
    text: { type: "text", label: "Text", group: "Content" },
    ...iconProps,
  },
  defaultProps: { text: "Learn more", ...noIcons, style: { width: "fit-content" } },
});

export { link };
