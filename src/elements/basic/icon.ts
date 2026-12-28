import { defineElement } from "@/editor/core/index.ts";

const icon = defineElement({
  key: "icon",
  label: "Icon",
  group: "Basic",
  tags: ["icon"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "star", style: { width: "24px", height: "24px" } },
});

export { icon };
