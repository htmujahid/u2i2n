import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const empty = defineElement({
  key: "empty",
  label: "Empty state",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: { style: { position: "relative" } },
});

const emptyHeader = defineElement({
  key: "empty-header",
  label: "Empty header",
  parent: "empty",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const emptyMedia = defineElement({
  key: "empty-media",
  label: "Empty media",
  parent: "empty-header",
  tags: ["container"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "folder" },
  canContain: () => true,
});

const emptyTitle = defineElement({
  key: "empty-title",
  label: "Empty title",
  parent: "empty-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "No data" },
});

const emptyDescription = defineElement({
  key: "empty-description",
  label: "Empty description",
  parent: "empty-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "No data found" },
});

const emptyContent = defineElement({
  key: "empty-content",
  label: "Empty content",
  parent: "empty",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

export { empty, emptyContent, emptyDescription, emptyHeader, emptyMedia, emptyTitle };
