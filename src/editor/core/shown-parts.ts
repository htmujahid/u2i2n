import type { ElementDefinition } from "./define-element.ts";
import type { EditorNode } from "./document.ts";
import type { PropValues } from "./element-props.ts";

// The parts in view when only some can be, like one tab: `count` of them, from the active one.
// Without one, or when it was deleted, it's the first.
const shownParts = (node: EditorNode, type: string, active: unknown, count = 1) => {
  const children = node.children.filter((child) => child.type === type);
  const index = Math.max(
    children.findIndex(({ id }) => id === active),
    0,
  );
  const start = Math.max(Math.min(index, children.length - count), 0);
  return children.slice(start, start + count);
};

// The props the node needs to show the child, like an open dialog. Nothing when it already does.
const propsToShow = (
  element: ElementDefinition | undefined,
  node: EditorNode,
  child: string,
): PropValues | null => {
  const type = node.children.find(({ id }) => id === child)?.type;
  const changes = Object.entries(element?.props ?? {}).flatMap(([name, prop]) => {
    const value = node.props[name];
    if (prop.type === "boolean" && prop.shows === type && !value) return [[name, true]];
    if (prop.type !== "part" || prop.of !== type) return [];
    const count = prop.perView ? Number(node.props[prop.perView]) || 1 : 1;
    return shownParts(node, prop.of, value, count).some(({ id }) => id === child)
      ? []
      : [[name, child]];
  });
  return changes.length > 0 ? Object.fromEntries(changes) : null;
};

export { propsToShow, shownParts };
