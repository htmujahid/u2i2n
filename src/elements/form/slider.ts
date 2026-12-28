import { defineElement } from "@/editor/core/index.ts";

const slider = defineElement({
  key: "slider",
  label: "Slider",
  group: "Form",
  tags: ["control"],
  props: { value: { type: "number", label: "Value", group: "Content", min: 0, max: 100 } },
  defaultProps: { value: "33" },
});

export { slider };
