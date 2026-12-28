import type { ElementDefinition, PropValues } from "../core/index.ts";

// Changes with the props that say what state a view starts in, like `open` or `checked`. As its key, the view
// starts over with them, so it can use a component's `defaultOpen` everywhere.
const startKey = (element: ElementDefinition | undefined, props: PropValues) =>
  Object.entries(element?.props ?? {})
    .filter(([, { type }]) => type === "boolean")
    .map(([name]) => (props[name] ? name : ""))
    .join(" ");

export { startKey };
