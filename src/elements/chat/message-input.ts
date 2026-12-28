import { defineElement } from "@/editor/core/index.ts";

// An input group, made of the same parts.
const messageInput = defineElement({
  key: "message-input",
  label: "Message input",
  group: "Chat",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

export { messageInput };
