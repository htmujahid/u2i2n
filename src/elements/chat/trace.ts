import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const trace = defineElement({
  key: "trace",
  label: "Trace",
  group: "Chat",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const traceLine = defineElement({
  key: "trace-line",
  label: "Trace line",
  parent: ["trace", "trace-collapsible-trigger", "trace-collapsible-content"],
  tags: ["container"],
  props: {
    status: {
      type: "select",
      label: "Status",
      group: "Properties",
      options: ["done", "running", "error", "pending"],
    },
  },
  defaultProps: { status: "done" },
});

const traceIcon = defineElement({
  key: "trace-icon",
  label: "Trace icon",
  parent: "trace-line",
  tags: ["container"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "search" },
  canContain: () => true,
});

const traceTitle = defineElement({
  key: "trace-title",
  label: "Trace title",
  parent: "trace-line",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Step" },
});

const traceDescription = defineElement({
  key: "trace-description",
  label: "Trace description",
  parent: "trace-line",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "2s" },
});

const traceCollapsible = defineElement({
  key: "trace-collapsible",
  label: "Trace collapsible",
  parent: ["trace", "trace-collapsible-content"],
  tags: ["container"],
  props: { open: opens("trace-collapsible-content") },
  defaultProps: { open: true },
});

const traceCollapsibleTrigger = defineElement({
  key: "trace-collapsible-trigger",
  label: "Trace collapsible trigger",
  parent: "trace-collapsible",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const traceCollapsibleContent = defineElement({
  key: "trace-collapsible-content",
  label: "Trace collapsible content",
  parent: "trace-collapsible",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

export {
  trace,
  traceCollapsible,
  traceCollapsibleContent,
  traceCollapsibleTrigger,
  traceDescription,
  traceIcon,
  traceLine,
  traceTitle,
};
