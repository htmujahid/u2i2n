import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { textProp } from "../part-props.ts";
import { inputProps, textareaProps } from "./text-control-props.ts";

const inputGroup = defineElement({
  key: "input-group",
  label: "Input group",
  group: "Form",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

// The message input of a chat is one too.
const groups = ["input-group", "message-input"] as const;

const inputGroupInput = defineElement({
  key: "input-group-input",
  label: "Input group input",
  parent: groups,
  tags: ["control"],
  props: inputProps,
  defaultProps: { placeholder: "Search...", type: "text" },
});

const inputGroupTextarea = defineElement({
  key: "input-group-textarea",
  label: "Input group textarea",
  parent: groups,
  tags: ["control"],
  props: textareaProps,
  defaultProps: { placeholder: "Ask, search or chat..." },
});

const inputGroupAddon = defineElement({
  key: "input-group-addon",
  label: "Input group addon",
  parent: groups,
  tags: ["container"],
  props: {
    align: {
      type: "select",
      label: "Side",
      group: "Properties",
      options: ["inline-start", "inline-end", "block-start", "block-end"],
    },
  },
  defaultProps: { align: "inline-start" },
  canContain: () => true,
});

const inputGroupIcon = defineElement({
  key: "input-group-icon",
  label: "Input group icon",
  parent: "input-group-addon",
  tags: ["icon"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "search" },
});

const inputGroupText = defineElement({
  key: "input-group-text",
  label: "Input group text",
  parent: "input-group-addon",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "12 results" },
});

const inputGroupButton = defineElement({
  key: "input-group-button",
  label: "Input group button",
  parent: "input-group-addon",
  tags: ["button"],
  props: {
    text: textProp,
    ...iconProps,
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "outline", "secondary", "ghost", "destructive"],
    },
    size: { type: "select", label: "Size", group: "Properties", options: ["xs", "sm"] },
  },
  defaultProps: { text: "Search", ...noIcons, variant: "ghost", size: "xs" },
});

export {
  inputGroup,
  inputGroupAddon,
  inputGroupButton,
  inputGroupIcon,
  inputGroupInput,
  inputGroupText,
  inputGroupTextarea,
};
