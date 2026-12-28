import { defineElement } from "@/editor/core/index.ts";

const separator = defineElement({
  key: "separator",
  label: "Separator",
  group: "Layout",
  tags: ["shape"],
  props: {
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["horizontal", "vertical"],
    },
  },
  defaultProps: { orientation: "horizontal" },
});

export { separator };
