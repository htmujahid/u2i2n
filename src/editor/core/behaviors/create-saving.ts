import { parseDocument, serializeDocument } from "../document.ts";
import { indexNodes } from "../operations.ts";
import type { EditorContext } from "../state.ts";
import type { History } from "./create-history.ts";

// Waits for a short pause, so typing doesn't save every letter.
const delay = 400;

// Keeps the document in the storage, and follows it when another tab changes it.
const createSaving = ({ store, options }: EditorContext, history: History) => {
  const start = () => {
    const { storage, elements, root } = options();
    if (!storage) return;

    let saved = store.get().document;
    let scheduled = saved;
    let written = storage.get();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const save = () => {
      clearTimeout(timer);
      timer = undefined;
      const { document } = store.get();
      if (document === saved) return;
      const value = serializeDocument(document);
      // Set first, as writing tells this page's own listener too.
      const before = written;
      written = value;
      const isWritten = storage.set(value);
      if (isWritten) saved = document;
      else written = before;
      store.set({ saving: isWritten ? "saved" : "failed" });
    };

    const stops = [
      store.subscribe(() => {
        const { document, saving } = store.get();
        if (document === saved || document === scheduled) return;
        scheduled = document;
        clearTimeout(timer);
        timer = setTimeout(save, delay);
        if (saving !== "pending") store.set({ saving: "pending" });
      }),
      storage.subscribe((value) => {
        if (value === null || value === written) return;
        const document = parseDocument(value, elements, root);
        if (!document) return;
        written = value;
        saved = document;
        clearTimeout(timer);
        const { selected } = store.get();
        const entries = indexNodes(document);
        const left = selected.filter((id) => entries.has(id));
        const isLeft = left.length > 0 || selected.length === 0;
        history.commit(document, isLeft ? left : [document.root.id]);
        store.set({ saving: "saved" });
      }),
    ];

    window.addEventListener("pagehide", save);
    return () => {
      save();
      window.removeEventListener("pagehide", save);
      for (const stop of stops) stop();
    };
  };

  return { start };
};

export { createSaving };
