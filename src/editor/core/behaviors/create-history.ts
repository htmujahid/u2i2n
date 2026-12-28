import { announce } from "@ui-sdk/core";
import type { EditorDocument } from "../document.ts";
import type { EditorContext, HistoryEntry } from "../state.ts";

const maxEntries = 100;
// Typing or dragging a slider is one step, until it pauses for this long.
const pause = 1000;

// Every change to the document goes through `commit`, so it can be undone.
const createHistory = ({ store }: EditorContext) => {
  let last: { key: string; time: number } | undefined;

  const current = (): HistoryEntry => {
    const { document, selected } = store.get();
    return { document, selected };
  };

  // Changes with the same `key` in a row are undone together.
  const commit = (document: EditorDocument, selected = store.get().selected, key?: string) => {
    const now = Date.now();
    const continues = key !== undefined && last?.key === key && now - last.time < pause;
    last = key === undefined ? undefined : { key, time: now };
    const past = continues ? store.get().past : [...store.get().past, current()].slice(-maxEntries);
    store.set({ document, selected, past, future: [] });
  };

  const undo = () => {
    const { past, future, dragging } = store.get();
    const entry = past.at(-1);
    if (!entry || dragging.length > 0) return;
    last = undefined;
    store.set({ ...entry, past: past.slice(0, -1), future: [...future, current()] });
    announce("Undone");
  };

  const redo = () => {
    const { past, future, dragging } = store.get();
    const entry = future.at(-1);
    if (!entry || dragging.length > 0) return;
    last = undefined;
    store.set({ ...entry, past: [...past, current()], future: future.slice(0, -1) });
    announce("Redone");
  };

  return { commit, undo, redo };
};

type History = ReturnType<typeof createHistory>;

export { createHistory, type History };
