import { useLayoutEffect, useReducer, useSyncExternalStore } from "react";
import type { StyleProperty } from "../core/index.ts";
import { useEditorApi } from "./context.ts";
import { useNode } from "./use-node.ts";

// How the node really looks on the canvas, with the styles of its component. `theme` is anything
// outside the editor that changes the look, so it's read again with it.
const useComputedStyle = (theme?: string) => {
  const { id } = useNode();
  const editor = useEditorApi();
  const document = useSyncExternalStore(editor.subscribe, () => editor.get().document);
  const device = useSyncExternalStore(editor.subscribe, () => editor.get().device);

  // The canvas shows a change after this renders, so it's read again then.
  const [, readAgain] = useReducer((count: number) => count + 1, 0);
  useLayoutEffect(readAgain, [id, document, device, theme]);

  const el = id && editor.elementFor(id);
  return (property: StyleProperty) => (el ? getComputedStyle(el)[property] : "");
};

export { useComputedStyle };
