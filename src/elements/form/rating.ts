import { defineElement } from "@/editor/core/index.ts";

const rating = defineElement({
  key: "rating",
  label: "Rating",
  group: "Form",
  tags: ["control"],
  props: { value: { type: "number", label: "Stars", group: "Content", min: 0, max: 5 } },
  defaultProps: { value: "4" },
});

export { rating };
