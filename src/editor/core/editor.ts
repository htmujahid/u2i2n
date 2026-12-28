import { css, definePrimitive, live } from "@ui-sdk/core";
import { ariaKeyshortcuts, registerShortcut } from "@ui-sdk/core/shortcuts";
import { createCanvasView } from "./behaviors/create-canvas-view.ts";
import { createHistory } from "./behaviors/create-history.ts";
import { createLayers } from "./behaviors/create-layers.ts";
import { addsToSelection, createNodeDrag } from "./behaviors/create-node-drag.ts";
import { createNodeLasso } from "./behaviors/create-node-lasso.ts";
import { createNodes } from "./behaviors/create-nodes.ts";
import { createSaving } from "./behaviors/create-saving.ts";
import { createSelection } from "./behaviors/create-selection.ts";
import { createSelectionBox } from "./behaviors/create-selection-box.ts";
import { createShortcuts } from "./behaviors/create-shortcuts.ts";
import { createNode, parseDocument, rootId } from "./document.ts";
import { contains } from "./drop-target.ts";
import type { EditorContext, EditorOptions, EditorState } from "./state.ts";

const undoKeys = "mod+z";
const redoKeys = "mod+shift+z mod+y";

const createEditorApi = (context: EditorContext) => {
  const { store } = context;
  const view = createCanvasView(context);
  const history = createHistory(context);
  const nodes = createNodes(context, view, history);
  const saving = createSaving(context, history);
  const layers = createLayers(nodes);
  const selection = createSelection(context, nodes, view);
  const lasso = createNodeLasso(context, nodes, selection);
  const selectionBox = createSelectionBox(context, nodes);
  const shortcuts = createShortcuts(selection);

  return {
    get: () => store.get(),
    subscribe: (listener: () => void) => store.subscribe(listener),
    insert: nodes.insert,
    update: nodes.update,
    move: nodes.move,
    remove: nodes.remove,
    duplicate: nodes.duplicate,
    canDuplicate: nodes.canDuplicate,
    addableParts: nodes.addableParts,
    clear: nodes.clear,
    exportPage: nodes.exportPage,
    importPage: nodes.importPage,
    create: nodes.create,
    undo: history.undo,
    redo: history.redo,
    startSaving: saving.start,
    select: selection.select,
    selectMany: selection.selectMany,
    removeSelected: selection.remove,
    reveal: selection.reveal,
    show: selection.show,
    isHidden: nodes.isHidden,
    find: nodes.find,
    selectedNodes: () => {
      const selected = new Set(store.get().selected);
      return nodes.list().filter(({ id }) => selected.has(id));
    },
    label: nodes.label,
    pathTo: nodes.pathTo,
    isEmpty: nodes.isEmpty,
    elementFor: nodes.elementFor,
    // Without the root, which is always there.
    count: () => nodes.list().length - 1,
    mountNode: nodes.mount,
    mountLayer: layers.mountLayer,
    focus: () => context.element("frame")?.focus({ preventScroll: true }),
    ...createNodeDrag(context, nodes, layers, selection, lasso, view),
    viewport: view.viewport,
    fitCanvas: view.fit,
    fitWidth: view.fitWidth,
    fitSelected: selection.fit,
    followSelected: selectionBox.follow,
    lassoStyle: (state: EditorState) => lasso.style(state),
    zoomTo: view.zoomTo,
    setDevice: view.setDevice,
    // A press that draws a rectangle doesn't click, so only a press that stayed put gets here.
    clickFrame: (event: MouseEvent) => {
      if (addsToSelection(event)) return;
      const { clientX: x, clientY: y } = event;
      const id = nodes.at(x, y)?.id;
      // Already so when it's pressed, except for one of several, which could still be dragged.
      if (id && id !== rootId) {
        selection.select(id);
        return;
      }
      // The page is around the root's margin too. Next to it, nothing stays selected.
      const page = context.element("canvas")?.getBoundingClientRect();
      selection.select(page && contains(page, x, y) ? rootId : null);
    },
    // Whether it did something with what's selected.
    keydownLayers: (event: KeyboardEvent) => shortcuts.edit(event),
    keydown: (event: KeyboardEvent) => {
      if (!view.viewport.keydown(event)) shortcuts.keydown(event);
    },
  };
};

type EditorApi = ReturnType<typeof createEditorApi>;

const editor = definePrimitive({
  name: "editor",
  options: {
    elements: "value",
    root: "string",
    devices: "value",
    defaultChildren: "value",
    repeats: "value",
    storage: "value",
  },
  state: ({ elements, root, devices, defaultChildren, storage }: EditorOptions): EditorState => ({
    document: parseDocument(storage?.get() ?? null, elements, root) ?? {
      root: createNode(elements, { type: root, children: defaultChildren?.[root] }, rootId),
    },
    selected: [rootId],
    lasso: null,
    lassoed: null,
    dragging: [],
    target: null,
    device: devices[0],
    viewport: { x: 0, y: 0, zoom: 1 },
    past: [],
    future: [],
    saving: "saved",
  }),
  live: ["viewport", "lasso"],
  api: (context) => createEditorApi(context),
  slots: (slot) => ({
    root: slot<object, { editor: EditorApi }>({
      state: (_state, { api }) => ({ editor: api }),
      bind: (_el, { api }) => api.startSaving(),
    }),
    "toolbox-item": slot<{ value: string }>({
      props: { value: "string" },
      attrs: () => ({ type: "button", style: "touch-action:none;user-select:none" }),
      press: ({ api, key }) => api.insert(key),
      on: {
        pointerdown: (event, { api, el, key }) => {
          if (el) api.pressToolboxItem(event, el, key);
        },
      },
    }),
    // The window people look through. It stays still and takes the gestures.
    frame: slot({
      attrs: () => ({
        role: "group",
        tabindex: "0",
        style: css({ position: "relative", overflow: "clip", "touch-action": "none" }),
      }),
      on: {
        wheel: (event, { api }) => api.viewport.wheel(event),
        pointerdown: (event, { api, el }) => {
          if (el) api.pressFrame(event, el);
        },
        click: (event, { api }) => api.clickFrame(event),
        keydown: (event, { api }) => api.keydown(event),
      },
      bind: (el, { api }) => {
        api.fitCanvas();
        // A text field keeps its own undo while someone types in it.
        const inPage = { allowInInput: false, repeat: true };
        const stops = [
          api.viewport.bindPan(el),
          registerShortcut(undoKeys, api.undo, { ...inPage, description: "Undo" }),
          registerShortcut(redoKeys, api.redo, { ...inPage, description: "Redo" }),
        ];
        return () => stops.forEach((stop) => stop?.());
      },
    }),
    // The world inside the frame, which pans and zooms. It's as wide as the device and grows
    // with its content, like a web page.
    canvas: slot({
      attrs: ({ device }) => ({
        "data-device": device.key,
        style: css({
          position: "absolute",
          left: "0",
          top: "0",
          width: `${device.width}px`,
          "min-height": `${device.height}px`,
          "user-select": "none",
        }),
      }),
      live: live((state, { api }) => ({ style: api.viewport.style(state) })),
    }),
    undo: slot({
      attrs: ({ past }) => ({
        type: "button",
        "aria-keyshortcuts": ariaKeyshortcuts(undoKeys),
        "aria-disabled": past.length === 0 ? "true" : undefined,
      }),
      press: ({ api }) => api.undo(),
    }),
    redo: slot({
      attrs: ({ future }) => ({
        type: "button",
        "aria-keyshortcuts": ariaKeyshortcuts(redoKeys),
        "aria-disabled": future.length === 0 ? "true" : undefined,
      }),
      press: ({ api }) => api.redo(),
    }),
    "zoom-in": slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.viewport.zoomBy(1.25),
    }),
    "zoom-out": slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.viewport.zoomBy(0.8),
    }),
    empty: slot({ present: ({ document }) => document.root.children.length === 0 }),
    // Around the selected node with this id. It goes inside the frame, after the canvas.
    "selection-box": slot<{ value: string }>({
      props: { value: "string" },
      attrs: () => ({
        "aria-hidden": "true",
        style: css({
          position: "absolute",
          left: "0",
          top: "0",
          "box-sizing": "border-box",
          "pointer-events": "none",
        }),
      }),
      bind: (el, { api, key }) => api.followSelected(el, key),
    }),
    // Drawn to select nodes. It's always there, and only seen while it's drawn.
    lasso: slot({
      attrs: () => ({ "aria-hidden": "true" }),
      live: live((state, { api }) => ({ style: api.lassoStyle(state) })),
    }),
    "delete-selected": slot({
      present: ({ selected }) => selected.length > 0,
      attrs: () => ({ type: "button" }),
      press: ({ api }) => {
        api.removeSelected();
        // The button leaves with them, so focus needs a new home.
        api.focus();
      },
    }),
    "drop-indicator": slot({
      present: ({ target }) => !!target?.line,
      attrs: ({ target }) => {
        const { orientation = "horizontal", left = 0, top = 0, length = 0 } = target?.line ?? {};
        return {
          "aria-hidden": "true",
          "data-orientation": orientation,
          style: css({
            position: "absolute",
            left: `${left}px`,
            top: `${top}px`,
            [orientation === "horizontal" ? "width" : "height"]: `${length}px`,
            "pointer-events": "none",
          }),
        };
      },
    }),
  }),
  agent: {
    actions: [
      "insert",
      "update",
      "move",
      "remove",
      "duplicate",
      "clear",
      "undo",
      "redo",
      "select",
      "selectMany",
      "show",
      "setDevice",
    ],
  },
});

export { editor, type EditorApi };
