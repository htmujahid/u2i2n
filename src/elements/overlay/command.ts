import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { textProp } from "../part-props.ts";

const command = defineElement({
  key: "command",
  label: "Command",
  group: "Overlay",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      borderTopWidth: "1px",
      borderRightWidth: "1px",
      borderBottomWidth: "1px",
      borderLeftWidth: "1px",
      height: "auto",
    },
  },
});

const commandInput = defineElement({
  key: "command-input",
  label: "Command input",
  parent: "command",
  tags: ["control"],
  props: { placeholder: { type: "text", label: "Hint", group: "Content" } },
  defaultProps: { placeholder: "Type a command or search..." },
});

const commandList = defineElement({
  key: "command-list",
  label: "Command list",
  parent: "command",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

// Only there when a search finds nothing.
const commandEmpty = defineElement({
  key: "command-empty",
  label: "Command empty",
  parent: "command-list",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "No results found." },
});

const commandGroup = defineElement({
  key: "command-group",
  label: "Command group",
  parent: "command-list",
  tags: ["container"],
  props: { heading: { type: "text", label: "Heading", group: "Content" } },
  defaultProps: { heading: "Group" },
});

const commandItem = defineElement({
  key: "command-item",
  label: "Command item",
  parent: ["command-group", "command-list"],
  tags: ["button"],
  props: { text: textProp, ...iconProps },
  defaultProps: { text: "Item", ...noIcons },
});

const commandShortcut = defineElement({
  key: "command-shortcut",
  label: "Command shortcut",
  parent: "command-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "⌘K" },
});

const commandSeparator = defineElement({
  key: "command-separator",
  label: "Command separator",
  parent: "command-list",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export {
  command,
  commandEmpty,
  commandGroup,
  commandInput,
  commandItem,
  commandList,
  commandSeparator,
  commandShortcut,
};
