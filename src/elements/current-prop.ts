import type { ElementProp } from "@/editor/core/index.ts";

// For a link to the page people are on.
const currentProp = {
  type: "boolean",
  label: "Current page",
  group: "Properties",
} as const satisfies ElementProp;

export { currentProp };
