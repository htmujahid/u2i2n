import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const progress = defineElement({
  key: "progress",
  label: "Progress",
  group: "Display",
  tags: ["control"],
  props: {
    value: { type: "number", label: "Value", group: "Content", min: 0, max: 100 },
  },
  defaultProps: { value: "56" },
});

const progressLabel = defineElement({
  key: "progress-label",
  label: "Progress label",
  parent: "progress",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Upload progress" },
});

// The number itself comes from the progress.
const progressValue = defineElement({
  key: "progress-value",
  label: "Progress value",
  parent: "progress",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export { progress, progressLabel, progressValue };
