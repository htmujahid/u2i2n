import type { ElementProp } from "@/editor/core/index.ts";

// For an element that opens. It's the only thing that opens it on the canvas, and what the preview
// starts with.
const openProp = {
  type: "boolean",
  label: "Open",
  group: "Properties",
} as const satisfies ElementProp;

// For one with a part that's only there while it's open.
const opens = (part: string) => ({ ...openProp, shows: part }) as const satisfies ElementProp;

export { openProp, opens };
