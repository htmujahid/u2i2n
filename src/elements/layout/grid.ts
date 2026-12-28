import { defineElement } from "@/editor/core/index.ts";

const grid = defineElement({
  key: "grid",
  label: "Grid",
  group: "Layout",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gap: "16px",
    },
  },
  canContain: () => true,
});

export { grid };
