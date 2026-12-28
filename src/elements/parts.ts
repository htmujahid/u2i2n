import { createContext, useContext, useMemo, useState } from "react";
import type { EditorNode } from "@/editor/core/index.ts";
import { useViewState } from "@/editor/react/index.ts";

// Every node of a type inside another, at any depth.
const partsOf = ({ children }: EditorNode, type: string): EditorNode[] =>
  children.flatMap((child) => [...(child.type === type ? [child] : []), ...partsOf(child, type)]);

// The node a part is in, for one that has to know which it is, like the second tab.
const ParentContext = createContext<EditorNode | null>(null);

// Its place among the parts of its kind.
const usePartIndex = () => {
  const { node } = useViewState();
  const parent = useContext(ParentContext);
  return parent ? partsOf(parent, node.type).findIndex(({ id }) => id === node.id) : -1;
};

type Picked = { picked?: string; pick: (id: string) => void };

// For links to pages, where only one is the current one. The inspector says which, until another
// is clicked in the preview.
const PickedContext = createContext<Picked>({ pick: () => {} });

const usePicked = (): Picked => {
  const [picked, pick] = useState<string>();
  return useMemo(() => ({ picked, pick }), [picked]);
};

const useCurrent = (isCurrent: boolean) => {
  const { node } = useViewState();
  const { picked, pick } = useContext(PickedContext);
  return { isCurrent: picked ? picked === node.id : isCurrent, pick: () => pick(node.id) };
};

export { ParentContext, partsOf, PickedContext, useCurrent, usePartIndex, usePicked };
