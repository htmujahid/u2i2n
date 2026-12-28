import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const item = defineElement({
  key: "item",
  label: "Item",
  group: "Display",
  tags: ["container"],
  props: {
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "outline", "muted"],
    },
    size: { type: "select", label: "Size", group: "Properties", options: ["xs", "sm", "default"] },
  },
  defaultProps: { variant: "outline", size: "default" },
});

const itemHeader = defineElement({
  key: "item-header",
  label: "Item header",
  parent: "item",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const itemMedia = defineElement({
  key: "item-media",
  label: "Item media",
  parent: "item",
  tags: ["container"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "shield" },
  canContain: () => true,
});

const itemContent = defineElement({
  key: "item-content",
  label: "Item content",
  parent: "item",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const itemTitle = defineElement({
  key: "item-title",
  label: "Item title",
  parent: "item-content",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Title" },
});

const itemDescription = defineElement({
  key: "item-description",
  label: "Item description",
  parent: "item-content",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Description" },
});

const itemActions = defineElement({
  key: "item-actions",
  label: "Item actions",
  parent: "item",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const itemFooter = defineElement({
  key: "item-footer",
  label: "Item footer",
  parent: "item",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const itemGroup = defineElement({
  key: "item-group",
  label: "Item group",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: ({ key }) => key === "item",
});

const itemSeparator = defineElement({
  key: "item-separator",
  label: "Item separator",
  parent: "item-group",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export {
  item,
  itemActions,
  itemContent,
  itemDescription,
  itemFooter,
  itemGroup,
  itemHeader,
  itemMedia,
  itemSeparator,
  itemTitle,
};
