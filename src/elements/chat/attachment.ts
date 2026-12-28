import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const attachment = defineElement({
  key: "attachment",
  label: "Attachment",
  group: "Chat",
  tags: ["container"],
  props: {
    state: {
      type: "select",
      label: "State",
      group: "Properties",
      options: ["done", "uploading", "processing", "error", "idle"],
    },
    size: { type: "select", label: "Size", group: "Properties", options: ["xs", "sm", "default"] },
    orientation: {
      type: "select",
      label: "Direction",
      group: "Properties",
      options: ["horizontal", "vertical"],
    },
  },
  defaultProps: {
    state: "done",
    size: "default",
    orientation: "horizontal",
    style: { width: "fit-content" },
  },
});

const attachmentMedia = defineElement({
  key: "attachment-media",
  label: "Attachment media",
  parent: "attachment",
  tags: ["container"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "file" },
  canContain: () => true,
});

const attachmentContent = defineElement({
  key: "attachment-content",
  label: "Attachment content",
  parent: "attachment",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const attachmentTitle = defineElement({
  key: "attachment-title",
  label: "Attachment title",
  parent: "attachment-content",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "sales-dashboard.pdf" },
});

const attachmentDescription = defineElement({
  key: "attachment-description",
  label: "Attachment description",
  parent: "attachment-content",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "PDF · 2.4 MB" },
});

const attachmentActions = defineElement({
  key: "attachment-actions",
  label: "Attachment actions",
  parent: "attachment",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const attachmentAction = defineElement({
  key: "attachment-action",
  label: "Attachment action",
  parent: "attachment-actions",
  tags: ["button"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "close" },
});

const attachmentGroup = defineElement({
  key: "attachment-group",
  label: "Attachment group",
  group: "Chat",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: ({ key }) => key === "attachment",
});

export {
  attachment,
  attachmentAction,
  attachmentActions,
  attachmentContent,
  attachmentDescription,
  attachmentGroup,
  attachmentMedia,
  attachmentTitle,
};
