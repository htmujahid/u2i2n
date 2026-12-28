import { defineElement } from "@/editor/core/index.ts";
import { contentProp } from "../part-props.ts";

const list = defineElement({
  key: "list",
  label: "List",
  group: "Basic",
  tags: ["container"],
  props: {
    marker: {
      type: "select",
      label: "Marker",
      group: "Properties",
      options: ["bullets", "numbers", "checks"],
    },
  },
  defaultProps: { marker: "bullets" },
});

const listItem = defineElement({
  key: "list-item",
  label: "List item",
  parent: "list",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "List item", style: { position: "relative" } },
  canContain: () => true,
});

export { list, listItem };
