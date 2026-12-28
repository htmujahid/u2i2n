import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";
import { currentProp } from "../current-prop.ts";

const pagination = defineElement({
  key: "pagination",
  label: "Pagination",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const paginationContent = defineElement({
  key: "pagination-content",
  label: "Pagination content",
  parent: "pagination",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const paginationItem = defineElement({
  key: "pagination-item",
  label: "Pagination item",
  parent: "pagination-content",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const paginationLink = defineElement({
  key: "pagination-link",
  label: "Pagination link",
  parent: "pagination-item",
  tags: ["button"],
  props: { text: textProp, current: currentProp },
  defaultProps: { text: "1", current: false },
});

const paginationPrevious = defineElement({
  key: "pagination-previous",
  label: "Pagination previous",
  parent: "pagination-item",
  tags: ["button"],
  props: { text: textProp },
  defaultProps: { text: "Previous" },
});

const paginationNext = defineElement({
  key: "pagination-next",
  label: "Pagination next",
  parent: "pagination-item",
  tags: ["button"],
  props: { text: textProp },
  defaultProps: { text: "Next" },
});

const paginationEllipsis = defineElement({
  key: "pagination-ellipsis",
  label: "Pagination ellipsis",
  parent: "pagination-item",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export {
  pagination,
  paginationContent,
  paginationEllipsis,
  paginationItem,
  paginationLink,
  paginationNext,
  paginationPrevious,
};
