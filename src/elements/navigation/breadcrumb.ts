import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const breadcrumb = defineElement({
  key: "breadcrumb",
  label: "Breadcrumb",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const breadcrumbList = defineElement({
  key: "breadcrumb-list",
  label: "Breadcrumb list",
  parent: "breadcrumb",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const breadcrumbItem = defineElement({
  key: "breadcrumb-item",
  label: "Breadcrumb item",
  parent: "breadcrumb-list",
  tags: ["container"],
  props: {},
  defaultProps: {},
  canContain: () => true,
});

const breadcrumbLink = defineElement({
  key: "breadcrumb-link",
  label: "Breadcrumb link",
  parent: "breadcrumb-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Page" },
});

const breadcrumbPage = defineElement({
  key: "breadcrumb-page",
  label: "Breadcrumb page",
  parent: "breadcrumb-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Current page" },
});

const breadcrumbEllipsis = defineElement({
  key: "breadcrumb-ellipsis",
  label: "Breadcrumb ellipsis",
  parent: "breadcrumb-item",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const breadcrumbSeparator = defineElement({
  key: "breadcrumb-separator",
  label: "Breadcrumb separator",
  parent: "breadcrumb-list",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export {
  breadcrumb,
  breadcrumbEllipsis,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
};
