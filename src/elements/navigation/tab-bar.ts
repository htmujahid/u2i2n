import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";
import { currentProp } from "../current-prop.ts";

const tabBar = defineElement({
  key: "tab-bar",
  label: "Tab bar",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: { style: { borderTopWidth: "1px" } },
});

const tabBarItem = defineElement({
  key: "tab-bar-item",
  label: "Tab bar item",
  parent: "tab-bar",
  tags: ["button"],
  props: {
    text: textProp,
    icon: { type: "icon", label: "Icon", group: "Content" },
    current: currentProp,
  },
  defaultProps: { text: "Page", icon: "star", current: false },
});

export { tabBar, tabBarItem };
