import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const kbd = defineElement({
  key: "kbd",
  label: "Key",
  group: "Display",
  tags: ["label"],
  props: { text: textProp },
  defaultProps: { text: "Ctrl" },
});

const kbdGroup = defineElement({
  key: "kbd-group",
  label: "Key group",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: { style: { width: "fit-content" } },
  canContain: ({ key }) => key === "kbd",
});

export { kbd, kbdGroup };
