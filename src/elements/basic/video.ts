import { defineElement } from "@/editor/core/index.ts";

const video = defineElement({
  key: "video",
  label: "Video",
  group: "Basic",
  tags: ["image"],
  props: {
    poster: { type: "text", label: "Cover", group: "Content", placeholder: "https://…" },
    length: { type: "text", label: "Length", group: "Content" },
  },
  defaultProps: { poster: "", length: "2:45", style: { aspectRatio: "16 / 9" } },
});

export { video };
