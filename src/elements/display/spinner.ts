import { defineElement } from "@/editor/core/index.ts";

const spinner = defineElement({
  key: "spinner",
  label: "Spinner",
  group: "Display",
  tags: ["icon"],
  props: {},
  defaultProps: {},
});

export { spinner };
