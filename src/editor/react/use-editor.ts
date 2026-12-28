import { useSyncExternalStore } from "react";
import { useEditorApi } from "./context.ts";

// The whole editor, for panels around the canvas. Inside an element, use `useNode`.
const useEditor = () => {
  const editor = useEditorApi();
  // Read apart, so panning, zooming and dragging don't re-render.
  const document = useSyncExternalStore(editor.subscribe, () => editor.get().document);
  const selected = useSyncExternalStore(editor.subscribe, () => editor.get().selected);

  const device = useSyncExternalStore(editor.subscribe, () => editor.get().device);

  const saving = useSyncExternalStore(editor.subscribe, () => editor.get().saving);

  return {
    root: document.root,
    count: editor.count(),
    // In the order they're on the page.
    selected: editor.selectedNodes(),
    // Everything the selected node is in, from the root, and the node itself. Only for one.
    path: editor
      .pathTo(selected.length === 1 ? selected[0] : null)
      .flatMap((id) => editor.find(id) ?? []),
    device,
    saving,
    insert: editor.insert,
    update: editor.update,
    move: editor.move,
    remove: editor.remove,
    clear: editor.clear,
    exportPage: editor.exportPage,
    importPage: editor.importPage,
    select: editor.select,
    selectMany: editor.selectMany,
    reveal: editor.reveal,
    keydownLayers: editor.keydownLayers,
    setDevice: editor.setDevice,
    fitCanvas: editor.fitCanvas,
    fitWidth: editor.fitWidth,
    fitSelected: editor.fitSelected,
    zoomTo: editor.zoomTo,
  };
};

// Apart from the rest, as it changes with every step of a pinch.
const useZoom = () => {
  const editor = useEditorApi();
  return useSyncExternalStore(editor.subscribe, () => editor.get().viewport.zoom);
};

export { useEditor, useZoom };
