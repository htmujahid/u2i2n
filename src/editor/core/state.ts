import type { createLocalStorage, LassoDraft, PrimitiveContext, Viewport } from "@ui-sdk/core";
import type { ElementDefinition } from "./define-element.ts";
import type { EditorDevice, EditorDevices } from "./device.ts";
import type { EditorDocument, NodeTemplate } from "./document.ts";
import type { DropTarget } from "./drop-target.ts";

type EditorOptions = {
  elements: readonly ElementDefinition[];
  // The key of the element everything is in. It's always there, once.
  root: string;
  devices: EditorDevices;
  // What is added inside an element along with it, by its key.
  defaultChildren?: Record<string, readonly NodeTemplate[]>;
  // The keys of the parts there can be any number of, like a tab. The others are there once.
  repeats?: readonly string[];
  // Where the document is kept between visits. Without one, it's gone after a reload.
  storage?: ReturnType<typeof createLocalStorage>;
};

// The document at one point, and what was selected in it.
type HistoryEntry = { document: EditorDocument; selected: readonly string[] };

type EditorState = {
  document: EditorDocument;
  // None after a press next to the page.
  selected: readonly string[];
  // The rectangle being drawn to select nodes, and the ones it would select.
  lasso: LassoDraft | null;
  lassoed: readonly string[] | null;
  // The nodes being moved. None while a new one is dragged in.
  dragging: readonly string[];
  target: DropTarget | null;
  device: EditorDevice;
  viewport: Viewport;
  past: readonly HistoryEntry[];
  future: readonly HistoryEntry[];
  saving: "saved" | "pending" | "failed";
};

type EditorContext = PrimitiveContext<EditorOptions, EditorState, string>;

export type { EditorContext, EditorOptions, EditorState, HistoryEntry };
