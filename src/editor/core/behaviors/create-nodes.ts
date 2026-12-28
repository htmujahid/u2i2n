import { announce } from "@ui-sdk/core";
import { isPartOf, type ElementDefinition } from "../define-element.ts";
import {
  copyNode,
  createNode,
  parseDocument,
  rootId,
  serializeDocument,
  type EditorDocument,
  type NodePlace,
  type NodeTemplate,
} from "../document.ts";
import type { PropValues } from "../element-props.ts";
import { contains } from "../drop-target.ts";
import { indexNodes, insertNode, moveNodes, removeNodes, updateNode } from "../operations.ts";
import { propsToShow } from "../shown-parts.ts";
import type { EditorContext } from "../state.ts";
import type { CanvasView } from "./create-canvas-view.ts";
import type { History } from "./create-history.ts";

const createNodes = (context: EditorContext, view: CanvasView, { commit }: History) => {
  const { store, options } = context;
  const mounted = new Map<string, HTMLElement>();
  let added: string | undefined;

  let indexed = store.get().document;
  let entries = indexNodes(indexed);
  const all = () => {
    const { document } = store.get();
    if (document !== indexed) {
      indexed = document;
      entries = indexNodes(document);
    }
    return entries;
  };

  const list = () => [...all().values()].map(({ node }) => node);
  const find = (id: string | null) => (id === null ? undefined : all().get(id)?.node);
  const children = (parent: string) => find(parent)?.children ?? [];
  // Only the root has none.
  const placeOf = (id: string | null) => (id === null ? null : (all().get(id)?.place ?? null));
  const parentOf = (id: string) => placeOf(id)?.parent ?? null;
  const isInside = (id: string, ancestor: string) => {
    let at: string | null = id;
    while (at !== null && at !== ancestor) at = parentOf(at);
    return at === ancestor;
  };

  // In the order they're on the page, without the root and what's inside another one of them.
  const outermost = (ids: readonly string[]) =>
    list().flatMap(({ id }) => {
      const isOutermost = ids.includes(id) && placeOf(id);
      const isIn = ids.some((other) => other !== id && isInside(id, other));
      return isOutermost && !isIn ? [id] : [];
    });

  // From the root to the node itself.
  const pathTo = (id: string | null) => {
    const path: string[] = [];
    for (let at = id; at !== null; at = parentOf(at)) path.unshift(at);
    return path;
  };

  const elementOf = (type?: string) => options().elements.find(({ key }) => key === type);
  // What an element is made of when it's added.
  const contentOf = (type?: string) => (type && options().defaultChildren?.[type]) || [];

  const repeats = (type: string) => !!options().repeats?.includes(type);

  const canContain = (parent: string, type: string) => {
    const element = elementOf(type);
    const container = elementOf(find(parent)?.type);
    if (!element || type === options().root) return false;
    if (element.parent) return isPartOf(element, container?.key);
    return !!container?.canContain?.(element);
  };

  const isContainer = (id: string) => {
    const element = elementOf(find(id)?.type);
    if (!element) return false;
    // One that's only in itself, like the item of a tree, is complete without any.
    const hasPart = (part: ElementDefinition) => part !== element && isPartOf(part, element.key);
    return !!element.canContain || options().elements.some(hasPart);
  };

  // A container that has nothing in it to see. One can also have words or an icon of its own.
  const isEmpty = (id: string) => {
    const node = find(id);
    if (!node || node.children.length > 0 || !isContainer(id)) return false;
    const props = Object.entries(elementOf(node.type)?.props ?? {});
    return !props.some(
      ([name, { type }]) =>
        (type === "text" || type === "textarea" || type === "icon") && node.props[name],
    );
  };

  // A part is taken from what its parent is made of, so a new footer is like the first one. One
  // that repeats starts as itself, or every new tab would be called like the first.
  const templateFor = (type: string, parent: string): NodeTemplate =>
    (elementOf(type)?.parent &&
      !repeats(type) &&
      contentOf(find(parent)?.type).find((template) => template.type === type)) || {
      type,
      children: contentOf(type),
    };

  const label = (id: string | null) => {
    const node = find(id);
    return node ? (elementOf(node.type)?.label ?? node.type) : null;
  };
  const describe = (id: string) => {
    const place = placeOf(id);
    if (!place) return `${label(id)}`;
    const { parent, index } = place;
    return `${label(id)}, ${index + 1} of ${children(parent).length} in ${label(parent)}`;
  };

  // A part goes back to its own spot, like a header before the content. The rest go last.
  const defaultIndex = (parent: string, type: string) => {
    const siblings = children(parent);
    const parts = contentOf(find(parent)?.type).map((template) => template.type);
    const next =
      elementOf(type)?.parent && parts.includes(type)
        ? siblings.findIndex((node) => parts.indexOf(node.type) > parts.indexOf(type))
        : -1;
    return next === -1 ? siblings.length : next;
  };

  // Not the root, or a part there's only one of, like a card's header.
  const canDuplicate = (id: string) => {
    const type = find(id)?.type;
    if (!type || !placeOf(id)) return false;
    return !elementOf(type)?.parent || repeats(type);
  };

  // The parts to add from a node: the ones it has none of, like a deleted footer, and another of
  // its own kind when it repeats, like a tab.
  const addableParts = (id: string) => {
    const node = find(id);
    return options().elements.filter((element) => {
      const { key, parent } = element;
      if (!node || !parent) return false;
      if (key === node.type) return repeats(key);
      return isPartOf(element, node.type) && !node.children.some(({ type }) => type === key);
    });
  };

  // In the selected node, or in the closest one around it that can contain the type. With none or
  // several selected, that starts from the root.
  const defaultPlace = (type: string): NodePlace | null => {
    const { selected: all } = store.get();
    const selected = all.length === 1 ? all[0] : null;
    const place = placeOf(selected);
    // Another tab goes right after the selected one.
    if (place && repeats(type) && find(selected)?.type === type) {
      return { ...place, index: place.index + 1 };
    }
    let parent: string | null = selected ?? rootId;
    while (parent !== null && !canContain(parent, type)) parent = parentOf(parent);
    return parent === null ? null : { parent, index: defaultIndex(parent, type) };
  };

  // What has to change for a node to be shown, from its parent up to the root.
  const changesToShow = (id: string) => {
    const changes: { id: string; props: PropValues }[] = [];
    for (let child = id, node = find(parentOf(id)); node; node = find(parentOf(child))) {
      const props = propsToShow(elementOf(node.type), node, child);
      if (props) changes.push({ id: node.id, props });
      child = node.id;
    }
    return changes;
  };

  // A part that was just added is shown, like a new tab.
  const showPart = (document: EditorDocument, parent: string, id: string) => {
    const entries = indexNodes(document);
    const node = entries.get(parent)?.node;
    if (!node || !elementOf(entries.get(id)?.node.type)?.parent) return document;
    const props = propsToShow(elementOf(node.type), node, id);
    return props ? updateNode(document, parent, props) : document;
  };

  const boxes = () =>
    list().flatMap(({ id }) => {
      const el = mounted.get(id);
      return el ? [{ id, el }] : [];
    });

  const isAt = (el: Element, x: number, y: number) => contains(el.getBoundingClientRect(), x, y);

  // Scrolled or cut off, so it can't be seen at the point.
  const isClipped = (el: Element, x: number, y: number) => {
    for (let at = el.parentElement; at; at = at.parentElement) {
      if (at === context.element("canvas")) return false;
      if (getComputedStyle(at).overflow !== "visible" && !isAt(at, x, y)) return true;
    }
    return false;
  };

  // What can be seen of it, inside something that scrolls.
  const visibleBox = (el: HTMLElement) => {
    const canvas = context.element("canvas");
    let { left, top, right, bottom } = el.getBoundingClientRect();
    for (let at = el.parentElement; at && at !== canvas; at = at.parentElement) {
      if (getComputedStyle(at).overflow === "visible") continue;
      const around = at.getBoundingClientRect();
      left = Math.max(left, around.left);
      top = Math.max(top, around.top);
      right = Math.min(right, around.right);
      bottom = Math.min(bottom, around.bottom);
    }
    return right > left && bottom > top ? { left, top, right, bottom } : null;
  };

  // An open popup at the point. It covers what's under it, and the last one is on top.
  const layerAt = (x: number, y: number) =>
    [
      ...(context.element("canvas")?.querySelectorAll<HTMLElement>("[data-node-layer]") ?? []),
    ].findLast((el) => isAt(el, x, y));

  // Nodes are inert, so a press lands on the canvas and the node is found by its box.
  const at = (x: number, y: number): { id: string; el: HTMLElement } | undefined => {
    const area = layerAt(x, y) ?? context.element("canvas");
    if (!area) return undefined;
    // Something a view draws for a node besides its root, like the button of a tab.
    const handles = [...area.querySelectorAll<HTMLElement>("[data-node-handle]"), area];
    const handle = handles.findLast((el) => el.dataset.nodeHandle && isAt(el, x, y));
    if (handle?.dataset.nodeHandle) return { id: handle.dataset.nodeHandle, el: handle };
    // The last one is the innermost, as nodes come before what's inside them.
    return boxes().findLast(
      ({ el }) => area.contains(el) && isAt(el, x, y) && !isClipped(el, x, y),
    );
  };

  return {
    list,
    find,
    children,
    parentOf,
    placeOf,
    isInside,
    outermost,
    canContain,
    isEmpty,
    canDuplicate,
    addableParts,
    pathTo,
    label,
    describe,
    insert: (type: string, place: NodePlace | null = defaultPlace(type)) => {
      if (!place || !canContain(place.parent, type)) return;
      const node = createNode(options().elements, templateFor(type, place.parent));
      added = node.id;
      const document = insertNode(store.get().document, node, place);
      commit(showPart(document, place.parent, node.id), [node.id]);
      announce(`Added ${describe(node.id)}`);
    },
    update: (id: string, props: PropValues) => {
      const { style = {}, ...others } = props;
      const key = [id, ...Object.keys(others), ...Object.keys(style)].join(" ");
      commit(updateNode(store.get().document, id, props), undefined, key);
    },
    move: (ids: readonly string[], place: NodePlace) => {
      const moved = outermost(ids).flatMap((id) => find(id) ?? []);
      if (moved.length === 0) return;
      const canMove = moved.every(
        ({ id, type }) => canContain(place.parent, type) && !isInside(place.parent, id),
      );
      if (!canMove) return;
      commit(moveNodes(store.get().document, moved, place));
      announce(`Moved ${moved.length === 1 ? describe(moved[0].id) : `${moved.length} elements`}`);
    },
    // Puts a copy after it.
    duplicate: (id: string) => {
      const node = find(id);
      const place = placeOf(id);
      if (!node || !place || !canDuplicate(id)) return;
      const copy = copyNode(options().elements, node);
      added = copy.id;
      const next = { ...place, index: place.index + 1 };
      const document = insertNode(store.get().document, copy, next);
      commit(showPart(document, place.parent, copy.id), [copy.id]);
      announce(`Duplicated ${describe(copy.id)}`);
    },
    remove: (ids: readonly string[]) => {
      const removed = outermost(ids);
      if (removed.length === 0) return;
      const { document, selected } = store.get();
      const stays = (id: string) => !removed.some((other) => isInside(id, other));
      const left = selected.filter(stays);
      // With none of the selected ones left, it's the closest one to what's gone.
      const { parent, index } = placeOf(removed[0])!;
      const siblings = children(parent).map(({ id }) => id);
      const next =
        siblings.slice(index).find(stays) ?? siblings.slice(0, index).findLast(stays) ?? parent;
      const isLeft = left.length > 0 || selected.length === 0;
      const name = removed.length === 1 ? label(removed[0]) : `${removed.length} elements`;
      commit(removeNodes(document, new Set(removed)), isLeft ? left : [next]);
      announce(`Deleted ${name}`);
    },
    // In something that's closed, or a tab that isn't the active one.
    isHidden: (id: string) => changesToShow(id).length > 0,
    // Opens everything it's in.
    show: (id: string) => {
      const { document } = store.get();
      const shown = changesToShow(id).reduce(
        (at, { id, props }) => updateNode(at, id, props),
        document,
      );
      if (shown !== document) commit(shown);
    },
    // A new page, with the root as it starts.
    clear: () => {
      const { elements, root, defaultChildren } = options();
      const template = { type: root, children: defaultChildren?.[root] };
      commit({ root: createNode(elements, template, rootId) }, [rootId]);
      announce("Cleared the page");
    },
    // The page as text, to keep in a file.
    exportPage: () => serializeDocument(store.get().document, 2),
    // Replaces the page with one from `exportPage`. False when the text isn't one.
    importPage: (text: string) => {
      const { elements, root } = options();
      const document = parseDocument(text, elements, root);
      if (!document) return false;
      commit(document, [rootId]);
      announce("Imported the page");
      return true;
    },
    // An element as it's added, without adding it.
    create: (type: string) => createNode(options().elements, { type, children: contentOf(type) }),
    mount: (id: string, el: HTMLElement) => {
      mounted.set(id, el);
      if (id === added) {
        added = undefined;
        view.reveal(el);
      }
      return () => {
        if (mounted.get(id) === el) mounted.delete(id);
      };
    },
    boxes,
    visibleBox,
    at,
    layerAt,
    elementFor: (id: string) => mounted.get(id),
  };
};

type Nodes = ReturnType<typeof createNodes>;

export { createNodes, type Nodes };
