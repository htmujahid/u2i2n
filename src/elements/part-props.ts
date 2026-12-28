import type { ElementProp } from "@/editor/core/index.ts";

// The props that many parts share.

const textProp = { type: "text", label: "Text", group: "Content" } as const satisfies ElementProp;

// The same for words that can be on more than one line.
const contentProp = { ...textProp, type: "textarea" } as const satisfies ElementProp;

const variantProp = {
  type: "select",
  label: "Variant",
  group: "Properties",
  options: ["default", "outline", "secondary", "ghost", "destructive", "link"],
} as const satisfies ElementProp;

export { contentProp, textProp, variantProp };
