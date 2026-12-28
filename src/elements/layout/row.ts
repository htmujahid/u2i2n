import { defineElement } from "@/editor/core/index.ts";

const row = defineElement({
  key: "row",
  label: "Row",
  group: "Layout",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "8px",
    },
  },
  canContain: () => true,
});

export { row };
