import { usePart, usePrimitive, type PartProps } from "@ui-sdk/react/primitive";
import { memo, useSyncExternalStore, type ComponentType, type ReactNode } from "react";
import { node, type EditorNode, type ElementProp } from "../core/index.ts";
import { NodeContext, useEditorApi, useElement, useNodeHandle, useView } from "./context.ts";
import type { ElementView } from "./define-views.ts";
import { useNode } from "./use-node.ts";
import { startKey } from "./start-key.ts";
import { ViewStateContext } from "./view-state.ts";

function NodeProvider({ id, children }: { id: string; children?: ReactNode }) {
  const handle = usePrimitive(node, { nodeId: id, editor: useEditorApi() });
  return <NodeContext value={handle}>{children}</NodeContext>;
}

// Draws the node on the canvas, with its element's view.
function NodeRoot({ type, view: View }: { type: string; view: ElementView }) {
  const element = useElement(type);
  return usePart(
    useNodeHandle(),
    "root",
    {},
    {
      // The view keeps its own data-slot, which shadcn styles depend on.
      render: ({ "data-slot": _slot, ...attributes }: Record<string, unknown>, { node }) =>
        node ? (
          <ViewStateContext value={{ mode: "canvas", node }}>
            <View
              key={startKey(element, node.props)}
              props={node.props}
              // The editor takes every press, so nothing in it can be used itself.
              attributes={{ ...attributes, style: node.props.style, inert: true }}
            >
              <NodeList nodes={node.children} />
            </View>
          </ViewStateContext>
        ) : (
          <></>
        ),
    },
  );
}

// A node follows its own state, so a change around it doesn't draw it again.
const NodeItem = memo(function NodeItem({ id, type }: { id: string; type: string }) {
  const view = useView(type);
  if (!view) return null;
  return (
    <NodeProvider id={id}>
      <NodeRoot type={type} view={view} />
    </NodeProvider>
  );
});

function NodeList({ nodes }: { nodes: EditorNode[] }) {
  return nodes.map(({ id, type }) => <NodeItem key={id} id={id} type={type} />);
}

function NodeLabel() {
  return useNode().label;
}

type PropType = ElementProp["type"];

type FieldValue<Type extends PropType> = Type extends "boolean" ? boolean : string;

// What a field needs besides the prop itself.
type FieldExtras = {
  part: { parts: readonly EditorNode[] };
};

type FieldProps<Type extends PropType> = Extract<ElementProp, { type: Type }> & {
  value: FieldValue<Type>;
  onValueChange: (value: FieldValue<Type>) => void;
} & (Type extends keyof FieldExtras ? FieldExtras[Type] : unknown);

type FieldComponents = { [Type in PropType]: ComponentType<FieldProps<Type>> };

type NodeFieldsProps = {
  components: FieldComponents;
  renderGroup: (group: string, children: ReactNode) => ReactNode;
};

// One field per prop of the element, drawn with the component for its type.
function NodeFields({ components, renderGroup }: NodeFieldsProps) {
  const { type = "", props, children: parts, setProps } = useNode();
  const schema = Object.entries(useElement(type)?.props ?? {});

  const renderField = ([name, prop]: [string, ElementProp]) => {
    const FieldComponent = components[prop.type] as ComponentType<Record<string, unknown>>;
    return (
      <FieldComponent
        key={name}
        {...prop}
        {...(prop.type === "part" && { parts: parts.filter(({ type }) => type === prop.of) })}
        value={props[name]}
        onValueChange={(value: string | boolean) => setProps({ [name]: value })}
      />
    );
  };

  const groups = new Set(schema.map(([, prop]) => prop.group));
  return [...groups].map((group) =>
    renderGroup(group, schema.filter(([, prop]) => prop.group === group).map(renderField)),
  );
}

function NodeLayer(props: PartProps<"div">) {
  return usePart(useNodeHandle(), "layer", {}, props, "div");
}

function NodeDelete(props: PartProps<"button">) {
  return usePart(useNodeHandle(), "delete", {}, props, "button");
}

type SelectedNodeProps = {
  // For when there's none, or more than one.
  fallback?: ReactNode;
  children: ReactNode;
};

// Makes the selected node the one the node parts and `useNode` inside it are about.
function SelectedNode({ fallback, children }: SelectedNodeProps) {
  const editor = useEditorApi();
  const selected = useSyncExternalStore(editor.subscribe, () => editor.get().selected);
  if (selected.length !== 1) return fallback;
  return (
    <NodeProvider key={selected[0]} id={selected[0]}>
      {children}
    </NodeProvider>
  );
}

export {
  NodeDelete,
  NodeFields,
  NodeLabel,
  NodeLayer,
  NodeList,
  NodeProvider,
  SelectedNode,
  type FieldComponents,
  type FieldProps,
};
