import { useState, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";
import { useEditorApi } from "./context.ts";
import { NodeList } from "./node.tsx";
import { PageLayerContext } from "./page-popup.tsx";
import { parts } from "./parts.tsx";

type EditorCanvasProps = Omit<ComponentProps<typeof parts.Canvas>, "children"> & {
  children?: ReactNode;
};

function EditorCanvas({ children, ...props }: EditorCanvasProps) {
  const editor = useEditorApi();
  const document = useSyncExternalStore(editor.subscribe, () => editor.get().document);
  const [layer, setLayer] = useState<HTMLElement | null>(null);
  return (
    <parts.Canvas {...props}>
      <PageLayerContext value={layer}>
        <NodeList nodes={[document.root]} />
      </PageLayerContext>
      {/* Open popups go here, over the whole page. Presses go through to a text being edited. */}
      <div
        ref={setLayer}
        style={{ position: "absolute", inset: 0, zIndex: 1000, pointerEvents: "none" }}
      />
      {children}
    </parts.Canvas>
  );
}

export { EditorCanvas };
