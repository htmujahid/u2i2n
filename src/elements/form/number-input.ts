import { defineElement } from "@/editor/core/index.ts";

const numberInput = defineElement({
  key: "number-input",
  label: "Number",
  group: "Form",
  tags: ["control"],
  props: { value: { type: "number", label: "Value", group: "Content" } },
  defaultProps: { value: "1", style: { width: "160px" } },
});

export { numberInput };
