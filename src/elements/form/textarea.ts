import { defineElement } from "@/editor/core/index.ts";
import { textareaProps } from "./text-control-props.ts";

const textarea = defineElement({
  key: "textarea",
  label: "Textarea",
  group: "Form",
  tags: ["control"],
  props: textareaProps,
  defaultProps: { placeholder: "Type your message here." },
});

export { textarea };
