import { createContext, useContext } from "react";
import type { EditorNode } from "../core/index.ts";

// On the canvas a view is only looked at, in the preview it's used for real, and a thumbnail shows
// what it is in a small space.
type ViewMode = "canvas" | "preview" | "thumbnail";

const ViewStateContext = createContext<{ mode: ViewMode; node: EditorNode } | null>(null);

// For a view that looks different on the canvas, or draws something for each node inside it.
const useViewState = () => {
  const state = useContext(ViewStateContext);
  if (!state) throw new Error("useViewState needs a view of a node around it.");
  return state;
};

// For a tag that stands for a node besides its root: pressing it on the canvas selects the node.
// It's outlined when the node is selected and can't be seen itself.
const nodeHandle = (id: string) => ({ "data-node-handle": id });

// For an open popup without nodes in it. It covers the page, and all of it stands for the node.
const nodeLayer = (id: string) => ({ ...nodeHandle(id), "data-node-layer": "", inert: true });

// For what dims the page behind a popup. Pressing it selects the node too.
const nodeBackdrop = (id: string) => ({ ...nodeLayer(id), "data-node-backdrop": "" });

export { ViewStateContext, nodeBackdrop, nodeHandle, nodeLayer, useViewState, type ViewMode };
