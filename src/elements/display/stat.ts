import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const stat = defineElement({
  key: "stat",
  label: "Stat",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const statLabel = defineElement({
  key: "stat-label",
  label: "Stat label",
  parent: "stat",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Revenue" },
});

const statValue = defineElement({
  key: "stat-value",
  label: "Stat value",
  parent: "stat",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "$45,231" },
});

const statChange = defineElement({
  key: "stat-change",
  label: "Stat change",
  parent: "stat",
  tags: ["text"],
  props: {
    text: textProp,
    trend: { type: "select", label: "Trend", group: "Properties", options: ["up", "down", "none"] },
  },
  defaultProps: { text: "20.1% this month", trend: "up" },
});

export { stat, statChange, statLabel, statValue };
