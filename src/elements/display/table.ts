import { defineElement } from "@/editor/core/index.ts";
import { contentProp, textProp } from "../part-props.ts";

const table = defineElement({
  key: "table",
  label: "Table",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const tableCaption = defineElement({
  key: "table-caption",
  label: "Table caption",
  parent: "table",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "A list of your recent invoices." },
});

const tableHeader = defineElement({
  key: "table-header",
  label: "Table header",
  parent: "table",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const tableBody = defineElement({
  key: "table-body",
  label: "Table body",
  parent: "table",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const tableFooter = defineElement({
  key: "table-footer",
  label: "Table footer",
  parent: "table",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const tableRow = defineElement({
  key: "table-row",
  label: "Table row",
  parent: ["table-header", "table-body", "table-footer"],
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const tableHead = defineElement({
  key: "table-head",
  label: "Table head",
  parent: "table-row",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Column" },
});

const tableCell = defineElement({
  key: "table-cell",
  label: "Table cell",
  parent: "table-row",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Cell", style: { position: "relative" } },
  canContain: () => true,
});

export { table, tableBody, tableCaption, tableCell, tableFooter, tableHead, tableHeader, tableRow };
