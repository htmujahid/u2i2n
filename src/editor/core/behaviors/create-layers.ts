import type { DropTarget, LayerDrop } from "../drop-target.ts";
import type { Nodes } from "./create-nodes.ts";

// The rows of a layers panel: one for each node, except in closed branches.
const createLayers = (nodes: Nodes) => {
  const mounted = new Map<string, HTMLElement>();

  const rows = () =>
    nodes.list().flatMap(({ id }) => {
      const el = mounted.get(id);
      return el ? [{ id, rect: el.getBoundingClientRect() }] : [];
    });

  const targetAt = (
    types: readonly string[],
    dragging: readonly string[],
    x: number,
    y: number,
  ) => {
    const all = rows();
    const row = all.find(({ rect }) => y < rect.bottom) ?? all.at(-1);
    if (!row || x < row.rect.left || x > row.rect.right || y < all[0].rect.top) return null;

    const { id, rect } = row;
    const place = nodes.placeOf(id);
    const children = nodes.children(id);

    const drop = (parent: string, index: number, position: LayerDrop["position"]) => {
      const isAllowed =
        types.every((type) => nodes.canContain(parent, type)) &&
        !dragging.some((id) => nodes.isInside(parent, id));
      return isAllowed ? { parent, index, line: null, layer: { id, position } } : null;
    };
    const before = () => place && drop(place.parent, place.index, "before");
    const inside = () => drop(id, children.length, "inside");
    // What comes after an open branch's row is its first child.
    const isOpen = children.some((child) => mounted.has(child.id));
    const after = () =>
      isOpen ? drop(id, 0, "first") : place && drop(place.parent, place.index + 1, "after");

    // Below the last row is the end of the page.
    if (y > rect.bottom) {
      const root = nodes.list()[0].id;
      const canDrop = types.every((type) => nodes.canContain(root, type));
      const index = nodes.children(root).length;
      return canDrop
        ? { parent: root, index, line: null, layer: { id: root, position: "inside" as const } }
        : null;
    }

    const at = (y - rect.top) / rect.height;
    const middle = inside();
    if (middle && at > 0.25 && at < 0.75) return middle;
    return (at < 0.5 ? before() : after()) ?? middle;
  };

  return {
    mountLayer: (id: string, el: HTMLElement) => {
      mounted.set(id, el);
      return () => {
        if (mounted.get(id) === el) mounted.delete(id);
      };
    },
    rowFor: (id: string) => mounted.get(id),
    targetAt: (
      types: readonly string[],
      dragging: readonly string[],
      x: number,
      y: number,
    ): DropTarget | null => targetAt(types, dragging, x, y),
  };
};

type Layers = ReturnType<typeof createLayers>;

export { createLayers, type Layers };
