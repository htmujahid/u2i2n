import { defineElement } from "@/editor/core/index.ts";

const map = defineElement({
  key: "map",
  label: "Map",
  group: "Basic",
  tags: ["image"],
  props: { place: { type: "text", label: "Place", group: "Content" } },
  defaultProps: { place: "12 Main Street", style: { aspectRatio: "16 / 9" } },
});

export { map };
