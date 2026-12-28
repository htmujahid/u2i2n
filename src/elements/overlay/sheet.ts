import { defineElement } from "@/editor/core/index.ts";
import { iconProps, noIcons } from "../icon-props.ts";
import { contentProp, textProp, variantProp } from "../part-props.ts";
import { opens } from "../open-prop.ts";

const sheet = defineElement({
  key: "sheet",
  label: "Sheet",
  group: "Overlay",
  tags: ["container"],
  props: { open: opens("sheet-content") },
  defaultProps: { open: false, style: { width: "fit-content" } },
});

const sheetTrigger = defineElement({
  key: "sheet-trigger",
  label: "Sheet trigger",
  parent: "sheet",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Open", ...noIcons, variant: "outline" },
});

const sheetContent = defineElement({
  key: "sheet-content",
  label: "Sheet content",
  parent: "sheet",
  tags: ["container"],
  props: {
    text: contentProp,
    side: {
      type: "select",
      label: "Side",
      group: "Properties",
      options: ["left", "right", "top", "bottom"],
    },
  },
  defaultProps: { text: "", side: "right" },
  canContain: () => true,
});

const sheetHeader = defineElement({
  key: "sheet-header",
  label: "Sheet header",
  parent: "sheet-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const sheetTitle = defineElement({
  key: "sheet-title",
  label: "Sheet title",
  parent: "sheet-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Are you absolutely sure?" },
});

const sheetDescription = defineElement({
  key: "sheet-description",
  label: "Sheet description",
  parent: "sheet-header",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "This action cannot be undone." },
});

const sheetFooter = defineElement({
  key: "sheet-footer",
  label: "Sheet footer",
  parent: "sheet-content",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const sheetClose = defineElement({
  key: "sheet-close",
  label: "Sheet close",
  parent: "sheet-footer",
  tags: ["button"],
  props: { text: textProp, ...iconProps, variant: variantProp },
  defaultProps: { text: "Cancel", ...noIcons, variant: "outline" },
});

export {
  sheet,
  sheetClose,
  sheetContent,
  sheetDescription,
  sheetFooter,
  sheetHeader,
  sheetTitle,
  sheetTrigger,
};
