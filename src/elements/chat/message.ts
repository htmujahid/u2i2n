import { defineElement } from "@/editor/core/index.ts";
import { contentProp } from "../part-props.ts";

const messageGroup = defineElement({
  key: "message-group",
  label: "Message group",
  group: "Chat",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      paddingTop: "16px",
      paddingRight: "16px",
      paddingBottom: "16px",
      paddingLeft: "16px",
    },
  },
  canContain: () => true,
});

const message = defineElement({
  key: "message",
  label: "Message",
  group: "Chat",
  tags: ["container"],
  props: {
    align: { type: "select", label: "Side", group: "Properties", options: ["start", "end"] },
  },
  defaultProps: { align: "start" },
});

const messageAvatar = defineElement({
  key: "message-avatar",
  label: "Message avatar",
  parent: "message",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const messageContent = defineElement({
  key: "message-content",
  label: "Message content",
  parent: "message",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const messageHeader = defineElement({
  key: "message-header",
  label: "Message header",
  parent: "message-content",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Olivia", style: { position: "relative" } },
  canContain: () => true,
});

const messageFooter = defineElement({
  key: "message-footer",
  label: "Message footer",
  parent: "message-content",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Delivered", style: { position: "relative" } },
  canContain: () => true,
});

export { message, messageAvatar, messageContent, messageFooter, messageGroup, messageHeader };
