import { defineElement } from "@/editor/core/index.ts";

const image = defineElement({
  key: "image",
  label: "Image",
  group: "Basic",
  tags: ["image"],
  props: {
    src: { type: "text", label: "URL", group: "Content", placeholder: "https://…" },
    alt: { type: "text", label: "Alt text", group: "Content", placeholder: "What it shows" },
  },
  defaultProps: {
    src: "",
    alt: "",
    // An image without a file has no size of its own.
    style: { width: "100%", aspectRatio: "16 / 9" },
  },
});

export { image };
