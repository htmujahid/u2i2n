import { defineElement } from "@/editor/core/index.ts";
import { contentProp } from "../part-props.ts";

const resizable = defineElement({
  key: "resizable",
  label: "Resizable",
  group: "Layout",
  tags: ["container"],
  props: {
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["horizontal", "vertical"],
    },
  },
  defaultProps: {
    orientation: "horizontal",
    style: {
      height: "200px",
      borderTopWidth: "1px",
      borderRightWidth: "1px",
      borderBottomWidth: "1px",
      borderLeftWidth: "1px",
    },
  },
});

const resizablePanel = defineElement({
  key: "resizable-panel",
  label: "Resizable panel",
  parent: "resizable",
  tags: ["container"],
  props: {
    text: contentProp,
    size: {
      type: "number",
      label: "Size",
      group: "Properties",
      min: 5,
      max: 95,
      hint: "In percent.",
    },
  },
  defaultProps: { text: "Panel", size: "50", style: { position: "relative" } },
  canContain: () => true,
});

const resizableHandle = defineElement({
  key: "resizable-handle",
  label: "Resizable handle",
  parent: "resizable",
  tags: ["shape"],
  props: { grip: { type: "boolean", label: "Grip", group: "Properties" } },
  defaultProps: { grip: true },
});

export { resizable, resizableHandle, resizablePanel };
