import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const alert = defineElement({
  key: "alert",
  label: "Alert",
  group: "Display",
  tags: ["container"],
  props: {
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "destructive"],
    },
  },
  defaultProps: { variant: "default" },
});

const alertIcon = defineElement({
  key: "alert-icon",
  label: "Alert icon",
  parent: "alert",
  tags: ["icon"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "info" },
});

const alertTitle = defineElement({
  key: "alert-title",
  label: "Alert title",
  parent: "alert",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Heads up!" },
});

const alertDescription = defineElement({
  key: "alert-description",
  label: "Alert description",
  parent: "alert",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Something needs your attention.", style: { position: "relative" } },
  canContain: () => true,
});

const alertAction = defineElement({
  key: "alert-action",
  label: "Alert action",
  parent: "alert",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "" },
  canContain: () => true,
});

export { alert, alertAction, alertDescription, alertIcon, alertTitle };
