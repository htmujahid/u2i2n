import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const tree = defineElement({
  key: "tree",
  label: "Tree",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

// With other items inside it's a folder.
const treeItem = defineElement({
  key: "tree-item",
  label: "Tree item",
  parent: ["tree", "tree-item"],
  tags: ["button"],
  props: {
    text: textProp,
    icon: { type: "icon", label: "Icon", group: "Content" },
    open: opens("tree-item"),
  },
  defaultProps: { text: "Item", icon: "", open: true },
});

export { tree, treeItem };
