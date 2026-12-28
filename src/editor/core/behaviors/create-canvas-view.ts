import { announce, createViewport } from "@ui-sdk/core";
import type { EditorContext, EditorState } from "../state.ts";

const padding = 40;

const createCanvasView = (context: EditorContext) => {
  const { store, options } = context;
  const viewport = createViewport<EditorState>(context, {
    key: "viewport",
    surface: () => context.element("frame"),
  });

  // Shows the first screen of the page from its top, however long the page has grown.
  const fit = () => {
    const { width, height } = store.get().device;
    viewport.fit({ left: 0, top: 0, right: width, bottom: height }, { padding });
    viewport.setViewport({ ...viewport.get(), y: padding });
  };

  // As large as the view is wide, from the top. A page is scrolled down, so its height can wait.
  const fitWidth = () => {
    const { width } = store.get().device;
    viewport.fit({ left: 0, top: 0, right: width, bottom: 1 }, { padding });
    viewport.setViewport({ ...viewport.get(), y: padding });
  };

  return {
    viewport,
    fit,
    fitWidth,
    fitElements: (els: readonly HTMLElement[]) => {
      if (els.length === 0) return;
      const rects = els.map((el) => viewport.rectOf(el));
      viewport.fit(
        {
          left: Math.min(...rects.map(({ left }) => left)),
          top: Math.min(...rects.map(({ top }) => top)),
          right: Math.max(...rects.map(({ right }) => right)),
          bottom: Math.max(...rects.map(({ bottom }) => bottom)),
        },
        { padding },
      );
    },
    zoomTo: (zoom: number) => viewport.zoomTo(zoom),
    setDevice: (key: string) => {
      const device = options().devices.find((device) => device.key === key);
      if (!device) return;
      store.set({ device });
      fit();
      announce(`${device.label}, ${device.width} pixels wide`);
    },
    reveal: (el: HTMLElement) => {
      // First inside something that scrolls on the page.
      el.scrollIntoView({ block: "nearest", inline: "nearest" });
      const rect = viewport.rectOf(el);
      const view = viewport.visible();
      // An element that's wider than the view shouldn't push the page sideways.
      const inView = rect.left < view.right && rect.right > view.left;
      const { left, right } = inView ? view : rect;
      viewport.reveal({ ...rect, left, right }, { padding: { top: 24, bottom: 24 } });
    },
  };
};

type CanvasView = ReturnType<typeof createCanvasView>;

export { createCanvasView, type CanvasView };
