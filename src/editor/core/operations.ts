import type { EditorDocument, EditorNode, NodePlace } from "./document.ts";
import { mergeProps, type PropValues } from "./element-props.ts";

type NodeEntry = { node: EditorNode; place: NodePlace | null };

// Every node by its id, in reading order: a node comes right before what's inside it.
const indexNodes = ({ root }: EditorDocument) => {
  const entries = new Map<string, NodeEntry>();
  const add = (node: EditorNode, place: NodePlace | null) => {
    entries.set(node.id, { node, place });
    node.children.forEach((child, index) => add(child, { parent: node.id, index }));
  };
  add(root, null);
  return entries;
};

// Copies the changed node and the ones around it. All others stay the same objects.
const changeNode = (
  node: EditorNode,
  id: string,
  change: (node: EditorNode) => EditorNode,
): EditorNode => {
  if (node.id === id) return change(node);
  const children = node.children.map((child) => changeNode(child, id, change));
  return children.some((child, index) => child !== node.children[index])
    ? { ...node, children }
    : node;
};

const changeChildren = (
  { root }: EditorDocument,
  parent: string,
  change: (children: EditorNode[]) => EditorNode[],
): EditorDocument => ({
  root: changeNode(root, parent, (node) => ({ ...node, children: change(node.children) })),
});

const insertNode = (document: EditorDocument, node: EditorNode, { parent, index }: NodePlace) =>
  changeChildren(document, parent, (children) => children.toSpliced(index, 0, node));

const updateNode = ({ root }: EditorDocument, id: string, props: PropValues): EditorDocument => ({
  root: changeNode(root, id, (node) => ({ ...node, props: mergeProps(node.props, props) })),
});

// Without these nodes, and all that's in them.
const removeNodes = ({ root }: EditorDocument, ids: ReadonlySet<string>): EditorDocument => {
  const keep = (node: EditorNode): EditorNode => {
    const children = node.children.filter(({ id }) => !ids.has(id)).map(keep);
    const isSame =
      children.length === node.children.length &&
      children.every((child, index) => child === node.children[index]);
    return isSame ? node : { ...node, children };
  };
  return { root: keep(root) };
};

// Puts them together, in the order they're given. The index in `to` counts the nodes themselves,
// as the canvas shows them before the move.
const moveNodes = (document: EditorDocument, nodes: readonly EditorNode[], to: NodePlace) => {
  const ids = new Set(nodes.map(({ id }) => id));
  return changeChildren(removeNodes(document, ids), to.parent, (children) => {
    const siblings = indexNodes(document).get(to.parent)?.node.children ?? [];
    const before = siblings.slice(0, to.index).filter(({ id }) => ids.has(id)).length;
    return children.toSpliced(to.index - before, 0, ...nodes);
  });
};

export { indexNodes, insertNode, moveNodes, removeNodes, updateNode };
