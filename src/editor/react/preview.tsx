import { useState, type ComponentProps } from "react";
import type { EditorNode } from "../core/index.ts";
import { useEditorApi, useElement, useView } from "./context.ts";
import { startKey } from "./start-key.ts";
import { useEditor } from "./use-editor.ts";
import { ViewStateContext, type ViewMode } from "./view-state.ts";

// Only the element's view, so nothing of the editor is on it and it can be used for real.
function PreviewNode({ node, mode }: { node: EditorNode; mode: ViewMode }) {
  const View = useView(node.type);
  const element = useElement(node.type);
  if (!View) return null;
  return (
    <ViewStateContext value={{ mode, node }}>
      <View
        key={startKey(element, node.props)}
        props={node.props}
        attributes={{ style: node.props.style }}
      >
        {node.children.map((child) => (
          <PreviewNode key={child.id} node={child} mode={mode} />
        ))}
      </View>
    </ViewStateContext>
  );
}

// The page as visitors would see it, in place of the frame and canvas.
function EditorPreview(props: Omit<ComponentProps<"div">, "children">) {
  const { root } = useEditor();
  return (
    <div {...props}>
      <PreviewNode node={root} mode="preview" />
    </div>
  );
}

// An element as it looks when it's added, without the page around it.
function ElementPreview({ type }: { type: string }) {
  const editor = useEditorApi();
  const [node] = useState(() => editor.create(type));
  return <PreviewNode node={node} mode="thumbnail" />;
}

export { EditorPreview, ElementPreview };
