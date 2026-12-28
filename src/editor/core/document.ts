import type { ElementDefinition } from "./define-element.ts";
import { mergeProps, type PropValues } from "./element-props.ts";

type EditorNode = {
  id: string;
  type: string;
  props: PropValues;
  children: EditorNode[];
};

// Everything is inside the root, like the body of a web page.
type EditorDocument = { root: EditorNode };

// A node that isn't on the page yet: it gets an id, and the props left out, when it's added.
type NodeTemplate = {
  type: string;
  props?: PropValues;
  children?: readonly NodeTemplate[];
};

// `parent` is a node's id, and `index` counts its children.
type NodePlace = { parent: string; index: number };

// There is always one, so it has a fixed id.
const rootId = "root";

const createNode = (
  elements: readonly ElementDefinition[],
  { type, props, children = [] }: NodeTemplate,
  id: string = crypto.randomUUID(),
): EditorNode => {
  const element = elements.find(({ key }) => key === type);
  if (!element) throw new Error(`There is no element "${type}".`);
  return {
    id,
    type,
    props: mergeProps(element.defaultProps, props),
    children: children.map((child) => createNode(elements, child)),
  };
};

// The same with new ids, also where a prop has the id of a part.
const copyNode = (elements: readonly ElementDefinition[], node: EditorNode): EditorNode => {
  const children = node.children.map((child) => copyNode(elements, child));
  const schema = elements.find(({ key }) => key === node.type)?.props ?? {};
  const parts = Object.keys(schema).flatMap((name) => {
    if (schema[name].type !== "part") return [];
    const index = node.children.findIndex(({ id }) => id === node.props[name]);
    return index === -1 ? [] : [[name, children[index].id]];
  });
  return {
    ...node,
    id: crypto.randomUUID(),
    props: { ...node.props, ...Object.fromEntries(parts) },
    children,
  };
};

// The version is for changing the shape later without losing what people made.
const serializeDocument = (document: EditorDocument, indent?: number) =>
  JSON.stringify({ version: 1, ...document }, null, indent);

type SavedNode = { id?: unknown; type?: unknown; props?: unknown; children?: unknown };

const isObject = (value: unknown): value is object => typeof value === "object" && value !== null;

const parseStyle = (style: unknown) =>
  Object.fromEntries(
    Object.entries(isObject(style) ? style : {}).filter(
      ([, value]) => typeof value === "string" || typeof value === "number",
    ),
  );

// Without props that are gone or have another type now, which start with their default again.
const parseProps = ({ defaultProps }: ElementDefinition, props: unknown): PropValues =>
  Object.fromEntries(
    Object.entries(isObject(props) ? props : {}).flatMap(([name, value]) => {
      if (name === "style") return [[name, parseStyle(value)]];
      return typeof value === typeof defaultProps[name] ? [[name, value]] : [];
    }),
  );

// Leaves out nodes of elements that are gone, and gives the rest the props that are new. An id that's
// there twice, in a file someone changed, is replaced.
const parseNode = (
  elements: readonly ElementDefinition[],
  { id, type, props, children }: SavedNode,
  ids = new Set<string>(),
): EditorNode | null => {
  const element = elements.find(({ key }) => key === type);
  if (!element || typeof id !== "string") return null;
  const uniqueId = ids.has(id) ? crypto.randomUUID() : id;
  ids.add(uniqueId);
  return {
    id: uniqueId,
    type: element.key,
    props: mergeProps(element.defaultProps, parseProps(element, props)),
    children: (Array.isArray(children) ? children : []).flatMap((child: unknown) => {
      const node = isObject(child) ? parseNode(elements, child, ids) : null;
      return node ? [node] : [];
    }),
  };
};

// Nothing when the text isn't a document with this root.
const parseDocument = (
  text: string | null,
  elements: readonly ElementDefinition[],
  rootType: string,
): EditorDocument | null => {
  if (!text) return null;
  try {
    const saved: unknown = JSON.parse(text);
    if (!isObject(saved) || !("root" in saved) || !isObject(saved.root)) return null;
    const root = parseNode(elements, saved.root);
    return root?.id === rootId && root.type === rootType ? { root } : null;
  } catch {
    return null;
  }
};

export {
  copyNode,
  createNode,
  parseDocument,
  rootId,
  serializeDocument,
  type EditorDocument,
  type EditorNode,
  type NodePlace,
  type NodeTemplate,
};
