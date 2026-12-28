import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const bubble = defineElement({
  key: "bubble",
  label: "Bubble",
  group: "Chat",
  tags: ["container"],
  props: {
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"],
    },
    align: { type: "select", label: "Side", group: "Properties", options: ["start", "end"] },
  },
  defaultProps: { variant: "default", align: "start" },
});

const bubbleContent = defineElement({
  key: "bubble-content",
  label: "Bubble content",
  parent: "bubble",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Sounds good!", style: { position: "relative" } },
  canContain: () => true,
});

const bubbleReactions = defineElement({
  key: "bubble-reactions",
  label: "Bubble reactions",
  parent: "bubble",
  tags: ["label"],
  props: {
    text: textProp,
    side: { type: "select", label: "Edge", group: "Properties", options: ["top", "bottom"] },
    align: { type: "select", label: "Side", group: "Properties", options: ["start", "end"] },
  },
  defaultProps: { text: "👍", side: "bottom", align: "end" },
});

const bubbleGroup = defineElement({
  key: "bubble-group",
  label: "Bubble group",
  group: "Chat",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: ({ key }) => key === "bubble",
});

export { bubble, bubbleContent, bubbleGroup, bubbleReactions };
