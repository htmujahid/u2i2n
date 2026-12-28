import type { EditorNode } from "@/editor/core/index.ts";

// What's written in it, to tell two of the same apart.
const hintOf = ({ text, heading, placeholder, title, name, place, icon }: EditorNode["props"]) =>
  [text, heading, placeholder, title, name, place, icon].find(
    (value) => typeof value === "string" && value !== "",
  ) as string | undefined;

export { hintOf };
