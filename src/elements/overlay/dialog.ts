import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const dialog = defineElement({
  key: "dialog",
  label: "Dialog",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("dialog-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const dialogTrigger = defineElement({
  key: "dialog-trigger",
  label: "Dialog trigger",
  parent: "dialog",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Open", ...noIcons, variant: "outline" },
});

const dialogContent = defineElement({
  key: "dialog-content",
  label: "Dialog content",
  parent: "dialog",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "" },
  canContain: () => true,
});

const dialogHeader = defineElement({
  key: "dialog-header",
  label: "Dialog header",
  parent: "dialog-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const dialogTitle = defineElement({
  key: "dialog-title",
  label: "Dialog title",
  parent: "dialog-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Are you absolutely sure?" },
});

const dialogDescription = defineElement({
  key: "dialog-description",
  label: "Dialog description",
  parent: "dialog-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "This action cannot be undone." },
});

const dialogFooter = defineElement({
  key: "dialog-footer",
  label: "Dialog footer",
  parent: "dialog-content",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const dialogClose = defineElement({
  key: "dialog-close",
  label: "Dialog close",
  parent: "dialog-footer",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Cancel", ...noIcons, variant: "outline" },
});

export {
  dialog,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogTitle,
  dialogTrigger,
};
