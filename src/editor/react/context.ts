import type { PrimitiveHandle } from "@ui-sdk/react/primitive";
import { createContext, useContext } from "react";
import type { EditorApi, ElementDefinition, node } from "../core/index.ts";
import type { ElementViews } from "./define-views.ts";

const EditorContext = createContext<EditorApi | null>(null);
const ElementsContext = createContext<readonly ElementDefinition[]>([]);
const ViewsContext = createContext<ElementViews["components"]>({});
const NodeContext = createContext<PrimitiveHandle<typeof node> | null>(null);

// Only the actions, without following the state.
const useEditorApi = () => {
  const editor = useContext(EditorContext);
  if (!editor) throw new Error("The editor hooks need an EditorRoot around them.");
  return editor;
};

const useNodeHandle = () => {
  const handle = useContext(NodeContext);
  if (!handle) throw new Error("useNode and the node parts need a node around them.");
  return handle;
};

const useElement = (type: string) => useContext(ElementsContext).find(({ key }) => key === type);

const useView = (type: string) => useContext(ViewsContext)[type];

export {
  EditorContext,
  ElementsContext,
  NodeContext,
  ViewsContext,
  useEditorApi,
  useElement,
  useNodeHandle,
  useView,
};
