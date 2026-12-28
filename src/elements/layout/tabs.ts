import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp } from "../part-props.ts";

const tabs = defineElement({
  key: "tabs",
  label: "Tabs",
  group: "Layout",
  tags: ["container"],
  props: {
    active: { type: "part", of: "tabs-content", label: "Active tab", group: "Properties" },
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["horizontal", "vertical"],
    },
  },
  defaultProps: { active: "", orientation: "horizontal" },
});

const tabsList = defineElement({
  key: "tabs-list",
  label: "Tabs list",
  parent: "tabs",
  tags: ["container"],
  props: {
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "line"],
    },
  },
  defaultProps: { variant: "default" },
});

// Opens the content at the same place: the second trigger is for the second content.
const tabsTrigger = defineElement({
  key: "tabs-trigger",
  label: "Tabs trigger",
  parent: "tabs-list",
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "Tab", ...noIcons },
});

const tabsContent = defineElement({
  key: "tabs-content",
  label: "Tabs content",
  parent: "tabs",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "What's in this tab.", style: { position: "relative" } },
  canContain: () => true,
});

export { tabs, tabsContent, tabsList, tabsTrigger };
