import { defineElement } from "@/editor/core/index.ts";

const calendar = defineElement({
  key: "calendar",
  label: "Calendar",
  group: "Form",
  tags: ["control"],
  props: {
    months: { type: "select", label: "Months", group: "Properties", options: ["1", "2"] },
    caption: {
      type: "select",
      label: "Heading",
      group: "Properties",
      options: ["label", "dropdown"],
    },
  },
  defaultProps: {
    months: "1",
    caption: "label",
    style: {
      borderTopWidth: "1px",
      borderRightWidth: "1px",
      borderBottomWidth: "1px",
      borderLeftWidth: "1px",
    },
  },
});

export { calendar };
