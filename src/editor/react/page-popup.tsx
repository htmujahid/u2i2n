import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useEditorApi } from "./context.ts";
import { useViewState } from "./view-state.ts";

const PageLayerContext = createContext<HTMLElement | null>(null);

// `center` is in the middle of the page, at the height of the node. `cover` is the whole page, for
// a view that places the popup itself.
type PopupPlacement = "below" | "above" | "beside" | "center" | "cover";

const gap = 4;
const margin = 8;

type PagePopupProps = {
  placement: PopupPlacement;
  // The node it's next to, when that isn't its own.
  anchorId?: string;
  // As wide as what it's next to, like the list of a select.
  fitsAnchor?: boolean;
  children: ReactNode;
};

// A browser shows popups above everything, out of the zoomed canvas. This one is part of the page,
// next to the node it belongs to.
function PagePopup({ placement, anchorId, fitsAnchor = false, children }: PagePopupProps) {
  const { mode, node } = useViewState();
  const editor = useEditorApi();
  const layer = useContext(PageLayerContext);
  const popupRef = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<CSSProperties>({ visibility: "hidden" });

  useLayoutEffect(() => {
    const popup = popupRef.current;
    if (!layer || !popup || placement === "cover") return;

    const placeFor = (anchor: HTMLElement): CSSProperties => {
      const page = layer.getBoundingClientRect();
      const box = anchor.getBoundingClientRect();
      const zoom = page.width / layer.offsetWidth || 1;
      const [left, top] = [(box.left - page.left) / zoom, (box.top - page.top) / zoom];
      const [width, height] = [box.width / zoom, box.height / zoom];
      const right = Math.max(layer.offsetWidth - popup.offsetWidth - margin, margin);
      const bottom = Math.max(layer.offsetHeight - popup.offsetHeight - margin, margin);
      switch (placement) {
        case "above":
          return {
            left: Math.min(Math.max(left + (width - popup.offsetWidth) / 2, margin), right),
            top: top - popup.offsetHeight - gap,
          };
        case "beside":
          return { left: Math.min(left + width, right), top };
        case "center":
          return {
            left: (layer.offsetWidth - popup.offsetWidth) / 2,
            top: Math.min(Math.max(top + (height - popup.offsetHeight) / 2, margin), bottom),
          };
        default:
          return fitsAnchor
            ? { left, top: top + height + gap, width }
            : { left: Math.min(left, right), top: top + height + gap };
      }
    };

    // It can stay open while the page changes, and nothing tells when an element has moved.
    let frame = 0;
    let last = "";
    const follow = () => {
      // A node that was just added is mounted after what's inside it.
      const anchor = editor.elementFor(anchorId ?? node.id);
      if (anchor) {
        const next = placeFor(anchor);
        // Without the tiny differences that panning and zooming give.
        const key = Object.values(next)
          .map((value) => Math.round(Number(value) * 2))
          .join(" ");
        if (key !== last) setPlace(next);
        last = key;
      }
      frame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, [editor, layer, node.id, placement, anchorId, fitsAnchor]);

  if (mode === "thumbnail") return children;
  if (!layer) return null;
  if (placement === "cover") {
    return createPortal(
      <div style={{ display: "contents", pointerEvents: "auto" }}>{children}</div>,
      layer,
    );
  }
  return createPortal(
    <div
      ref={popupRef}
      style={{
        position: "absolute",
        width: "max-content",
        pointerEvents: "auto",
        maxWidth: fitsAnchor ? undefined : `calc(100% - ${margin * 2}px)`,
        ...place,
      }}
    >
      {children}
    </div>,
    layer,
  );
}

export { PageLayerContext, PagePopup, type PagePopupProps, type PopupPlacement };
