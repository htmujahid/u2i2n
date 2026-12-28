import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const timeline = defineElement({
  key: "timeline",
  label: "Timeline",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const timelineItem = defineElement({
  key: "timeline-item",
  label: "Timeline item",
  parent: "timeline",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const timelineMarker = defineElement({
  key: "timeline-marker",
  label: "Timeline marker",
  parent: "timeline-item",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const timelineConnector = defineElement({
  key: "timeline-connector",
  label: "Timeline connector",
  parent: "timeline-item",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const timelineTitle = defineElement({
  key: "timeline-title",
  label: "Timeline title",
  parent: "timeline-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Event" },
});

const timelineDescription = defineElement({
  key: "timeline-description",
  label: "Timeline description",
  parent: "timeline-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "9:30 AM" },
});

export {
  timeline,
  timelineConnector,
  timelineDescription,
  timelineItem,
  timelineMarker,
  timelineTitle,
};
