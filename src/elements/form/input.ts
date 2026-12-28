import { defineElement } from "@/editor/core/index.ts";
import { inputProps } from "./text-control-props.ts";

const input = defineElement({
  key: "input",
  label: "Input",
  group: "Form",
  tags: ["control"],
  props: inputProps,
  defaultProps: { placeholder: "Enter text", type: "text" },
});

export { input };
