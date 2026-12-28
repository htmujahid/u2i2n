import { defineElement } from "@/editor/core/index.ts";

const box = defineElement({
  key: "box",
  label: "Box",
  group: "Layout",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      // Anything placed absolutely inside is measured from here.
      position: "relative",
      paddingTop: "16px",
      paddingRight: "16px",
      paddingBottom: "16px",
      paddingLeft: "16px",
      gap: "16px",
    },
  },
  canContain: () => true,
});

export { box };
