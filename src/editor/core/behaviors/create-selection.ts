import { announce, createSelection as createSelectedKeys } from "@ui-sdk/core";
import { rootId } from "../document.ts";
import type { EditorContext } from "../state.ts";
import type { CanvasView } from "./create-canvas-view.ts";
import type { Nodes } from "./create-nodes.ts";

const createSelection = (context: EditorContext, nodes: Nodes, view: CanvasView) => {
  const { store } = context;
  const all = () => store.get().selected;
  // The one that's selected, when it's only one.
  const current = () => (all().length === 1 ? all()[0] : null);

  // The page can't be deleted or moved with others, so it's only selected on its own.
  const selectMany = (ids: readonly string[]) =>
    store.set({ selected: ids.length > 1 ? ids.filter((id) => id !== rootId) : ids });

  // What's next to the selected ones, for ranges and select all.
  const siblings = () => {
    const last = all().at(-1);
    const parent = (last && nodes.parentOf(last)) ?? rootId;
    return nodes.children(parent).map(({ id }) => id);
  };

  const keys = createSelectedKeys(context, {
    key: "selected",
    set: (ids) => {
      selectMany(ids);
      return true;
    },
    order: siblings,
    multiple: () => true,
  });

  const select = (id: string | null) => {
    if (id === null) selectMany([]);
    else keys.choose(id, { reason: "imperative" });
  };

  const describe = () => {
    const [first, ...others] = all();
    if (first === undefined) return "Nothing selected";
    return others.length > 0 ? `${others.length + 1} elements selected` : nodes.describe(first);
  };

  // How it looks on the canvas, or what it's hidden in.
  const drawn = (id: string | null) => {
    let at = id;
    while (at !== null && (nodes.isHidden(at) || !nodes.elementFor(at))) at = nodes.parentOf(at);
    return at === null ? undefined : nodes.elementFor(at);
  };
  // Pans just far enough to have it in view.
  const reveal = (id: string) => {
    const el = drawn(id);
    if (el) view.reveal(el);
  };

  return {
    describe,
    select,
    selectMany,
    toggle: (id: string) => {
      keys.toggle(id, { reason: "imperative" });
      announce(describe());
    },
    // Everything next to what's selected, or all that's on the page.
    toggleAll: () => {
      keys.toggleAll({ reason: "imperative" });
      announce(describe());
    },
    // Grows or shrinks a range from the first one that was selected.
    extend: (by: 1 | -1) => {
      const order = siblings();
      const range = order.filter((id) => all().includes(id));
      // The end that moves is the one the range didn't start at.
      const end = range.at(-1) === keys.anchor() ? range[0] : range.at(-1);
      const next = order[(end ? order.indexOf(end) : -1) + by];
      if (!next) return;
      keys.extend(next, { reason: "imperative", from: end });
      reveal(next);
      announce(describe());
    },
    reveal,
    // Zooms out until all of them are in view, or in to their real size at most.
    fit: () => view.fitElements(all().flatMap((id) => drawn(id) ?? [])),
    show: (id: string) => {
      nodes.show(id);
      // Once it's drawn.
      requestAnimationFrame(() => reveal(id));
    },
    step: (by: 1 | -1) => {
      const last = all().at(-1);
      const index = nodes.list().findIndex(({ id }) => id === last);
      const next = nodes.list()[index + by];
      if (!next) return;
      select(next.id);
      reveal(next.id);
      announce(nodes.describe(next.id));
    },
    move: (by: 1 | -1) => {
      const id = current();
      const place = nodes.placeOf(id);
      if (id === null || !place) return;
      const { parent, index } = place;
      if (!nodes.children(parent)[index + by]) return;
      nodes.move([id], { parent, index: by === 1 ? index + 2 : index - 1 });
    },
    // From several to none. From one up a level, and to none after the root.
    leave: () => {
      if (all().length === 0) return;
      const id = current();
      select(id && nodes.parentOf(id));
      announce(describe());
    },
    duplicate: () => {
      const id = current();
      if (id !== null) nodes.duplicate(id);
    },
    remove: () => nodes.remove(all()),
  };
};

type Selection = ReturnType<typeof createSelection>;

export { createSelection, type Selection };
