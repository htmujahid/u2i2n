import { defineElement } from "@/editor/core/index.ts";

const chart = defineElement({
  key: "chart",
  label: "Chart",
  group: "Display",
  tags: ["control"],
  props: {
    type: {
      type: "select",
      label: "Type",
      group: "Properties",
      options: ["bar", "line", "area", "pie"],
    },
    data: {
      type: "textarea",
      label: "Data",
      group: "Content",
      hint: "Names first, like “Month, Desktop, Mobile”, and then a line per point.",
    },
    legend: { type: "boolean", label: "Legend", group: "Properties" },
  },
  defaultProps: {
    type: "bar",
    data: "Month, Desktop, Mobile\nJan, 186, 80\nFeb, 305, 200\nMar, 237, 120\nApr, 173, 190\nMay, 209, 130",
    legend: true,
  },
});

export { chart };
