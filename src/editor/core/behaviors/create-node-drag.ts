import {
  bindDrag,
  bindDragPreview,
  createAutoScroll,
  dragThreshold,
  type DragPreview,
} from "@ui-sdk/core";
import { rootId, type NodePlace } from "../document.ts";
import {
  contains,
  directionOf,
  distanceTo,
  findGap,
  isAtEdge,
  isOutOfFlow,
  type DropTarget,
} from "../drop-target.ts";
import type { EditorContext } from "../state.ts";
import type { CanvasView } from "./create-canvas-view.ts";
import type { Layers } from "./create-layers.ts";
import type { NodeLasso } from "./create-node-lasso.ts";
import type { Nodes } from "./create-nodes.ts";
import type { Selection } from "./create-selection.ts";

type Drag = {
  handle: HTMLElement;
  // What follows the pointer.
  sources: readonly HTMLElement[];
  types: readonly string[];
  // The nodes being moved, or none for a new one.
  dragging: readonly string[];
  // How large the sources are drawn, when they're on the zoomed canvas.
  scale?: number;
  findTarget: (x: number, y: number) => DropTarget | null;
  // A long list scrolls when the pointer gets near its edge.
  scrolls?: boolean;
  drop: (place: NodePlace) => void;
};

// Held while pressing to select more than one.
const addsToSelection = ({ shiftKey, ctrlKey, metaKey }: MouseEvent) =>
  shiftKey || ctrlKey || metaKey;

const isOnly = (ids: readonly string[], id: string) => ids.length === 1 && ids[0] === id;

const createNodeDrag = (
  context: EditorContext,
  nodes: Nodes,
  layers: Layers,
  selection: Selection,
  lasso: NodeLasso,
  { viewport }: CanvasView,
) => {
  const { store } = context;
  let stop: (() => void) | undefined;
  context.onDestroy(() => stop?.());

  const childBoxes = (parent: string) =>
    nodes.children(parent).flatMap(({ id }) => {
      const el = nodes.elementFor(id);
      return el ? [{ id, el, rect: el.getBoundingClientRect() }] : [];
    });

  // Pressing one of several selected nodes, or something inside it, takes all of them along.
  const draggedFrom = (id: string) => {
    const { selected } = store.get();
    const isTogether = selected.length > 1 && selected.some((other) => nodes.isInside(id, other));
    return isTogether ? nodes.outermost(selected) : [id];
  };
  const typesOf = (ids: readonly string[]) => ids.flatMap((id) => nodes.find(id)?.type ?? []);

  const canContain = (parent: string, { types }: Pick<Drag, "types">) =>
    types.every((type) => nodes.canContain(parent, type));

  // The innermost node at the point that can contain the dragged ones.
  const containerAt = (
    drag: Pick<Drag, "types" | "dragging">,
    { id, el }: { id: string; el: Element },
    x: number,
    y: number,
  ): { id: string; el: Element } | undefined => {
    const isContainer = canContain(id, drag);
    const boxes = childBoxes(id).filter((box) => !drag.dragging.includes(box.id));
    const hit = boxes.filter(({ rect }) => contains(rect, x, y));
    // One out of the flow lies on top of the others.
    const under = hit.findLast(({ el }) => isOutOfFlow(el)) ?? hit[0];
    // The edges of a node are for dropping next to it, if anything can go there.
    if (under && !(isContainer && isAtEdge(under.rect, directionOf(el), x, y))) {
      const found = containerAt(drag, under, x, y);
      if (found) return found;
    }
    if (isContainer) return { id, el };
    if (id === rootId) return undefined;
    // Between the parts of something like a card, the closest part takes it.
    return boxes
      .filter((box) => canContain(box.id, drag))
      .toSorted((a, b) => distanceTo(a.rect, x, y) - distanceTo(b.rect, x, y))[0];
  };

  const targetAt = (
    drag: Pick<Drag, "types" | "dragging">,
    x: number,
    y: number,
  ): DropTarget | null => {
    const frame = context.element("frame");
    const canvas = context.element("canvas");
    // The canvas reaches under the panels around the frame, where nothing can be dropped.
    const root = nodes.elementFor(rootId);
    if (!frame || !canvas || !root || !contains(frame.getBoundingClientRect(), x, y)) return null;
    const page = canvas.getBoundingClientRect();
    if (!contains(page, x, y)) return null;

    // Over an open popup, only what's in it can take the drop.
    const layer = nodes.layerAt(x, y);
    const outermost = layer
      ? nodes.boxes().find(({ el }) => el === layer)
      : { id: rootId, el: root };
    const container = outermost && containerAt(drag, outermost, x, y);
    if (!container) return null;
    const { id: parent, el } = container;
    const direction = directionOf(el);
    const children = childBoxes(parent);
    const inFlow = children.filter((child) => !isOutOfFlow(child.el));
    const rects = inFlow.map(({ rect }) => rect);
    const gap = findGap(rects, direction, x, y);
    const { position, extent } = gap;
    // The gap counts only the children in the flow, and the place counts all of them.
    const next = inFlow[gap.index];
    const index = next ? children.indexOf(next) : children.length;
    if (position === undefined) return { parent, index, line: null };

    // Boxes are in screen pixels, and the line is placed inside the zoomed canvas.
    const { zoom } = viewport.get();
    const area = el.getBoundingClientRect();
    const isRow = direction === "horizontal";
    const [start, end] = extent ?? (isRow ? [area.top, area.bottom] : [area.left, area.right]);
    return {
      parent,
      index,
      line: {
        // Across the direction the children are laid out in.
        orientation: isRow ? "vertical" : "horizontal",
        left: ((isRow ? position : start) - page.left) / zoom,
        top: ((isRow ? start : position) - page.top) / zoom,
        length: (end - start) / zoom,
      },
    };
  };

  const focusFrame = () => context.element("frame")?.focus({ preventScroll: true });

  const start = (event: PointerEvent, drag: Drag) => {
    const { handle, sources, dragging, scale = 1, findTarget, scrolls = false, drop } = drag;
    let previews: DragPreview[] = [];
    let pointer = { x: event.clientX, y: event.clientY };
    const follow = () => store.set({ target: findTarget(pointer.x, pointer.y) });
    const scroll = createAutoScroll({ ignore: () => previews[0]?.el, onScroll: follow });

    stop?.();
    const release = bindDrag(handle, event, {
      threshold: dragThreshold,
      cancelOnEscape: true,
      onStart: () => {
        previews = sources.map((source) => {
          const preview = bindDragPreview(source, { x: event.clientX, y: event.clientY });
          // The copy keeps the item's styles, and a transition would make it trail the pointer.
          preview.el.style.transition = "none";
          if (scale !== 1) {
            // The copy gets the size on screen but not the zoom, so its content would be full size.
            const { width, height } = source.getBoundingClientRect();
            Object.assign(preview.el.style, {
              width: `${width / scale}px`,
              height: `${height / scale}px`,
              scale: String(scale),
              transformOrigin: "0 0",
            });
          }
          return preview;
        });
        store.set({ dragging });
      },
      onMove: ({ x, y }) => {
        for (const preview of previews) preview.move(x, y);
        pointer = { x, y };
        if (scrolls) scroll.update(x, y);
        follow();
      },
      onEnd: (end, canceled) => {
        const target =
          previews.length > 0 && !canceled ? findTarget(end.clientX, end.clientY) : null;
        stop?.();
        if (!target) return;
        drop({ parent: target.parent, index: target.index });
      },
    });
    stop = () => {
      stop = undefined;
      release();
      scroll.stop();
      for (const preview of previews) preview.remove();
      store.set({ dragging: [], target: null });
    };
  };

  return {
    pressToolboxItem(event: PointerEvent, el: HTMLElement, type: string) {
      if (event.button !== 0) return;
      start(event, {
        handle: el,
        sources: [el],
        types: [type],
        dragging: [],
        findTarget: (x, y) => targetAt({ types: [type], dragging: [] }, x, y),
        drop: (place) => {
          nodes.insert(type, place);
          focusFrame();
        },
      });
    },
    pressFrame(event: PointerEvent, frame: HTMLElement) {
      const pressed = event.button === 0 ? nodes.at(event.clientX, event.clientY) : undefined;
      const node = pressed && nodes.find(pressed.id);
      // The root stays where it is, so a drag from it draws a rectangle. A finger moves the canvas.
      if (!node || node.id === rootId) {
        if (event.button === 0 && event.pointerType !== "touch") lasso.pointerdown(event, frame);
        else viewport.pointerdown(event);
        return;
      }
      if (addsToSelection(event)) {
        selection.toggle(node.id);
        return;
      }
      const dragging = draggedFrom(pressed.id);
      // One of several stays one of them, until it turns out to be a click.
      const isAlone = isOnly(dragging, pressed.id);
      if (isAlone) selection.select(pressed.id);
      // The dimmed page around a dialog stands for it, but there's nothing to drag there.
      if (pressed.el.hasAttribute("data-node-backdrop")) {
        viewport.pointerdown(event);
        return;
      }
      const types = typesOf(dragging);
      start(event, {
        handle: frame,
        // One that's hidden isn't drawn anywhere.
        sources: isAlone
          ? [pressed.el]
          : dragging.flatMap((id) => {
              const el = nodes.elementFor(id);
              return el && nodes.visibleBox(el) ? [el] : [];
            }),
        types,
        dragging,
        scale: viewport.get().zoom,
        findTarget: (x, y) => targetAt({ types, dragging }, x, y),
        drop: (place) => {
          nodes.move(dragging, place);
          focusFrame();
        },
      });
    },
    pressLayer(event: PointerEvent, el: HTMLElement, id: string) {
      if (event.button !== 0 || id === rootId) return;
      const dragging = draggedFrom(id);
      const types = typesOf(dragging);
      start(event, {
        handle: el,
        sources: dragging.flatMap((id) => layers.rowFor(id) ?? []),
        types,
        dragging,
        findTarget: (x, y) => layers.targetAt(types, dragging, x, y),
        scrolls: true,
        drop: (place) => {
          nodes.move(dragging, place);
          if (isOnly(dragging, id)) selection.select(id);
        },
      });
    },
  };
};

export { addsToSelection, createNodeDrag };
