import type { EditorContext } from "../state.ts";
import type { Nodes } from "./create-nodes.ts";

// A box over a selected node. It's in the frame and not on the canvas, so nothing on the page
// covers it and its line stays as thin at every zoom.
const createSelectionBox = (context: EditorContext, nodes: Nodes) => {
  // One that isn't drawn can still have something that stands for it, like the button of a tab.
  const elementOf = (id: string) => {
    const el = nodes.elementFor(id);
    if (el && el.getClientRects().length > 0) return el;
    return context.element("canvas")?.querySelector<HTMLElement>(`[data-node-handle="${id}"]`);
  };

  // Nothing tells when an element has moved, so it's looked up before every paint.
  const follow = (el: HTMLElement, id: string) => {
    let request = 0;
    let last = "";
    const update = () => {
      request = requestAnimationFrame(update);
      const target = elementOf(id);
      const frame = context.element("frame")?.getBoundingClientRect();
      const box = target && nodes.visibleBox(target);
      const isShown = !!frame && !!box;
      // On whole pixels, or the line blurs.
      const [left, top, right, bottom] = isShown
        ? [
            Math.round(box.left - frame.left),
            Math.round(box.top - frame.top),
            Math.round(box.right - frame.left),
            Math.round(box.bottom - frame.top),
          ]
        : [0, 0, 0, 0];
      const next = [isShown, left, top, right, bottom].join(" ");
      if (next === last) return;
      last = next;
      Object.assign(el.style, {
        visibility: isShown ? "visible" : "hidden",
        transform: `translate(${left}px, ${top}px)`,
        width: `${right - left}px`,
        height: `${bottom - top}px`,
      });
    };
    update();
    return () => cancelAnimationFrame(request);
  };

  return { follow };
};

export { createSelectionBox };
