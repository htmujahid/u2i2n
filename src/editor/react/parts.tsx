import { createParts } from "@ui-sdk/react/primitive";
import { useSyncExternalStore, type ComponentProps, type ReactNode } from "react";
import { editor } from "../core/index.ts";
import { EditorContext, ElementsContext, useEditorApi, ViewsContext } from "./context.ts";
import type { ElementViews } from "./define-views.ts";

const parts = createParts(editor, {
  root: "div",
  "toolbox-item": "button",
  frame: "div",
  canvas: "div",
  undo: "button",
  redo: "button",
  "zoom-in": "button",
  "zoom-out": "button",
  empty: "div",
  "drop-indicator": "div",
  "selection-box": "div",
  lasso: "div",
  "delete-selected": "button",
});

type EditorRootProps = Omit<
  ComponentProps<typeof parts.Root>,
  "children" | "defaultChildren" | "repeats"
> & {
  views: ElementViews;
  children?: ReactNode;
};

function EditorRoot({ children, views, ...props }: EditorRootProps) {
  return (
    <ElementsContext value={props.elements}>
      <ViewsContext value={views.components}>
        <parts.Root {...props} defaultChildren={views.defaultChildren} repeats={views.repeats}>
          {({ editor }) => <EditorContext value={editor}>{children}</EditorContext>}
        </parts.Root>
      </ViewsContext>
    </ElementsContext>
  );
}

// One around each selected node, or each the rectangle would select while it's drawn.
function EditorSelectionBoxes(props: Omit<ComponentProps<typeof parts.SelectionBox>, "value">) {
  const editor = useEditorApi();
  const ids = useSyncExternalStore(editor.subscribe, () => {
    const { lassoed, selected } = editor.get();
    return lassoed ?? selected;
  });
  return ids.map((id) => <parts.SelectionBox key={id} {...props} value={id} />);
}

const {
  ToolboxItem: EditorToolboxItem,
  Frame: EditorFrame,
  Undo: EditorUndo,
  Redo: EditorRedo,
  ZoomIn: EditorZoomIn,
  ZoomOut: EditorZoomOut,
  Empty: EditorEmpty,
  DropIndicator: EditorDropIndicator,
  Lasso: EditorLasso,
  DeleteSelected: EditorDeleteSelected,
} = parts;

export {
  EditorDeleteSelected,
  EditorDropIndicator,
  EditorEmpty,
  EditorFrame,
  EditorLasso,
  EditorRoot,
  EditorRedo,
  EditorSelectionBoxes,
  EditorToolboxItem,
  EditorUndo,
  EditorZoomIn,
  EditorZoomOut,
  parts,
};
