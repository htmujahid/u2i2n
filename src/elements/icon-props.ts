import type { PropSchema } from "@/editor/core/index.ts";

// For an element with an icon before its label, after it, or both.
const iconProps = {
  startIcon: { type: "icon", label: "Left icon", group: "Content" },
  endIcon: { type: "icon", label: "Right icon", group: "Content" },
} as const satisfies PropSchema;

const noIcons = { startIcon: "", endIcon: "" };

type Icons = { startIcon: string; endIcon: string };

export { iconProps, noIcons, type Icons };
