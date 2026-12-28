import { defineElement } from "@/editor/core/index.ts";
import { contentProp } from "../part-props.ts";

const scrollArea = defineElement({
  key: "scroll-area",
  label: "Scroll area",
  group: "Layout",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: {
    text: "",
    style: {
      position: "relative",
      height: "200px",
      borderTopWidth: "1px",
      borderRightWidth: "1px",
      borderBottomWidth: "1px",
      borderLeftWidth: "1px",
    },
  },
  canContain: () => true,
});

export { scrollArea };
