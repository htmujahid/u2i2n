import { defineElement } from "@/editor/core/index.ts";

const codeBlock = defineElement({
  key: "code-block",
  label: "Code",
  group: "Basic",
  tags: ["control"],
  props: {
    title: { type: "text", label: "File", group: "Content" },
    code: { type: "textarea", label: "Code", group: "Content" },
    lineNumbers: { type: "boolean", label: "Numbers", group: "Properties" },
  },
  defaultProps: {
    title: "app.tsx",
    code: "export function App() {\n  return <h1>Hello</h1>;\n}",
    lineNumbers: false,
  },
});

export { codeBlock };
