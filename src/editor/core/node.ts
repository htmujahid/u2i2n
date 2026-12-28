import { definePrimitive } from "@ui-sdk/core";
import { rootId, type EditorNode } from "./document.ts";
import type { LayerDrop } from "./drop-target.ts";
import type { EditorApi } from "./editor.ts";
import type { PropValues } from "./element-props.ts";

type NodeOptions = { nodeId: string; editor: EditorApi };

type NodeState = {
  node: EditorNode | undefined;
  label: string | null;
  // The root can't be moved or deleted.
  isRoot: boolean;
  isSelected: boolean;
  isDragging: boolean;
  // Not on the canvas now, as what it's in is closed.
  isHidden: boolean;
  // Not the root, or a part there's only one of.
  canDuplicate: boolean;
  // Something is about to be dropped into it.
  isOver: boolean;
  // It can contain nodes, and has none yet.
  isEmpty: boolean;
  // Where a drop shows at its row in the layers.
  layerDrop: LayerDrop["position"] | undefined;
};

const readNode = ({ nodeId, editor }: NodeOptions): NodeState => {
  const { selected, dragging, target } = editor.get();
  const node = editor.find(nodeId);
  return {
    node,
    label: editor.label(nodeId),
    isRoot: nodeId === rootId,
    isSelected: selected.includes(nodeId),
    isDragging: dragging.includes(nodeId),
    isHidden: editor.isHidden(nodeId),
    canDuplicate: editor.canDuplicate(nodeId),
    isOver: target?.parent === nodeId,
    isEmpty: editor.isEmpty(nodeId),
    layerDrop: target?.layer?.id === nodeId ? target.layer.position : undefined,
  };
};

// The editor owns the data. A node follows its own part of it and sends changes back.
const node = definePrimitive({
  name: "node",
  options: { nodeId: "string", editor: "value" },
  state: readNode,
  api: ({ store, options, onDestroy }) => {
    const { nodeId, editor } = options();
    const follow = () => {
      const next = readNode({ nodeId, editor });
      // A removed node keeps its last state until it leaves the page.
      if (next.node) store.set(next);
    };
    onDestroy(editor.subscribe(follow));
    follow();

    return {
      select: () => editor.select(nodeId),
      show: () => editor.show(nodeId),
      setProps: (props: PropValues) => editor.update(nodeId, props),
      remove: () => editor.remove([nodeId]),
      addableParts: () => editor.addableParts(nodeId),
      duplicate: () => editor.duplicate(nodeId),
      focusCanvas: () => editor.focus(),
      mount: (el: HTMLElement) => editor.mountNode(nodeId, el),
      mountLayer: (el: HTMLElement) => editor.mountLayer(nodeId, el),
      pressLayer: (event: PointerEvent, el: HTMLElement) => editor.pressLayer(event, el, nodeId),
    };
  },
  slots: (slot) => ({
    root: slot<object, NodeState>({
      // Named after the node, as components use `data-selected` for their own parts.
      attrs: ({ isRoot, isSelected, isDragging, isOver, isEmpty }) => ({
        "data-node-selected": isSelected ? "" : undefined,
        "data-node-dragging": isDragging ? "" : undefined,
        "data-node-over": isOver ? "" : undefined,
        "data-node-empty": isEmpty && !isRoot ? "" : undefined,
      }),
      state: (state) => state,
      bind: (el, { api }) => api.mount(el),
    }),
    // Its row in a layers panel, which can be dragged to another place.
    layer: slot({
      attrs: ({ isDragging, layerDrop }) => ({
        "data-node-dragging": isDragging ? "" : undefined,
        "data-node-drop": layerDrop,
      }),
      on: {
        pointerdown: (event, { api, el }) => {
          if (el) api.pressLayer(event, el);
        },
      },
      bind: (el, { api }) => api.mountLayer(el),
    }),
    delete: slot({
      present: ({ isRoot }) => !isRoot,
      attrs: () => ({ type: "button" }),
      press: ({ api }) => {
        api.remove();
        // The button leaves with its node, so focus needs a new home.
        api.focusCanvas();
      },
    }),
  }),
  agent: { actions: ["select", "show", "setProps", "duplicate", "remove"] },
});

export { node };
