import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const alertDialog = defineElement({
  key: "alert-dialog",
  label: "Alert dialog",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("alert-dialog-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const alertDialogTrigger = defineElement({
  key: "alert-dialog-trigger",
  label: "Alert dialog trigger",
  parent: "alert-dialog",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Show Dialog", ...noIcons, variant: "outline" },
});

const alertDialogContent = defineElement({
  key: "alert-dialog-content",
  label: "Alert dialog content",
  parent: "alert-dialog",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "" },
  canContain: () => true,
});

const alertDialogHeader = defineElement({
  key: "alert-dialog-header",
  label: "Alert dialog header",
  parent: "alert-dialog-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const alertDialogMedia = defineElement({
  key: "alert-dialog-media",
  label: "Alert dialog media",
  parent: "alert-dialog-header",
  tags: ["container"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "warning" },
  canContain: () => true,
});

const alertDialogTitle = defineElement({
  key: "alert-dialog-title",
  label: "Alert dialog title",
  parent: "alert-dialog-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Are you absolutely sure?" },
});

const alertDialogDescription = defineElement({
  key: "alert-dialog-description",
  label: "Alert dialog description",
  parent: "alert-dialog-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: {
    text: "This action cannot be undone. This will permanently delete your account from our servers.",
  },
});

const alertDialogFooter = defineElement({
  key: "alert-dialog-footer",
  label: "Alert dialog footer",
  parent: "alert-dialog-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const alertDialogCancel = defineElement({
  key: "alert-dialog-cancel",
  label: "Alert dialog cancel",
  parent: "alert-dialog-footer",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Cancel", ...noIcons, variant: "outline" },
});

const alertDialogAction = defineElement({
  key: "alert-dialog-action",
  label: "Alert dialog action",
  parent: "alert-dialog-footer",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Continue", ...noIcons, variant: "default" },
});

export {
  alertDialog,
  alertDialogAction,
  alertDialogCancel,
  alertDialogContent,
  alertDialogDescription,
  alertDialogFooter,
  alertDialogHeader,
  alertDialogMedia,
  alertDialogTitle,
  alertDialogTrigger,
};
