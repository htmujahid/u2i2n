import { createLasso, type LassoDraft } from "@ui-sdk/core";
import { rootId } from "../document.ts";
import type { EditorContext, EditorState } from "../state.ts";
import type { Nodes } from "./create-nodes.ts";
import type { Selection } from "./create-selection.ts";

// A rectangle drawn on an empty spot of the canvas, which selects nodes.
const createNodeLasso = (context: EditorContext, nodes: Nodes, selection: Selection) => {
  const { store } = context;

  // A node with others inside it is taken when the rectangle is around all of it. Otherwise it's
  // what the rectangle touches inside it, or every rectangle would take the outermost ones.
  const nodesIn = (draft: LassoDraft) => {
    const frame = context.element("frame")?.getBoundingClientRect();
    if (!frame) return [];
    const left = frame.left + draft.left;
    const top = frame.top + draft.top;
    const right = frame.left + draft.right;
    const bottom = frame.top + draft.bottom;

    const take = (id: string): string[] => {
      const el = nodes.elementFor(id);
      const box = el && nodes.visibleBox(el);
      const isAround =
        box && left <= box.left && top <= box.top && right >= box.right && bottom >= box.bottom;
      if (isAround) return [id];
      const inside = nodes.children(id).flatMap((child) => take(child.id));
      if (inside.length > 0) return inside;
      const isTouched =
        box && left < box.right && right > box.left && top < box.bottom && bottom > box.top;
      return isTouched ? [id] : [];
    };
    return nodes.children(rootId).flatMap(({ id }) => take(id));
  };

  let draft: LassoDraft | null = null;
  let found: string[] = [];
  context.onDestroy(
    store.subscribe(() => {
      const { lasso, lassoed } = store.get();
      if (lasso === draft) return;
      draft = lasso;
      if (!lasso) {
        store.set({ lassoed: null });
        return;
      }
      // Its own keys are what was selected before, when Shift is held.
      const kept = lasso.keys.filter((id) => id !== rootId);
      found = [...new Set([...kept, ...nodesIn(lasso)])];
      if (found.join(" ") !== lassoed?.join(" ")) store.set({ lassoed: found });
    }),
  );

  return createLasso<EditorState>(
    // Without parts, as `nodesIn` looks for the nodes.
    { store, onDestroy: context.onDestroy, parts: () => [] },
    {
      slot: "node",
      draft: "lasso",
      selected: () => [...store.get().selected],
      set: () => {
        selection.selectMany(found);
        return true;
      },
      message: selection.describe,
    },
  );
};

type NodeLasso = ReturnType<typeof createNodeLasso>;

export { createNodeLasso, type NodeLasso };
