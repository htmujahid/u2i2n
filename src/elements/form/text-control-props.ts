import type { PropSchema } from "@/editor/core/index.ts";

const inputProps = {
  placeholder: { type: "text", label: "Hint", group: "Content" },
  type: {
    type: "select",
    label: "Type",
    group: "Properties",
    options: ["text", "email", "password", "number", "search", "date"],
  },
} as const satisfies PropSchema;

const textareaProps = {
  placeholder: { type: "text", label: "Hint", group: "Content" },
} as const satisfies PropSchema;

export { inputProps, textareaProps };
