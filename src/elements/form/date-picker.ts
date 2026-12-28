import { defineElement } from "@/editor/core/index.ts";
import { openProp } from "../open-prop.ts";

const datePicker = defineElement({
  key: "date-picker",
  label: "Date picker",
  group: "Form",
  tags: ["control"],
  props: {
    placeholder: { type: "text", label: "Hint", group: "Content" },
    open: openProp,
  },
  defaultProps: { placeholder: "Pick a date", open: false },
});

export { datePicker };
