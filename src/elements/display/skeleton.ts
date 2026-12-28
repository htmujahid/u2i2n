import { defineElement } from "@/editor/core/index.ts";

const skeleton = defineElement({
  key: "skeleton",
  label: "Skeleton",
  group: "Display",
  tags: ["shape"],
  props: {},
  defaultProps: {
    // It has no size of its own.
    style: { width: "100%", height: "16px" },
  },
});

export { skeleton };
