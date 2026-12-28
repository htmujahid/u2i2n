import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toast";
import {
  EditorCanvas,
  EditorDropIndicator,
  EditorEmpty,
  EditorFrame,
  EditorLasso,
  EditorSelectionBoxes,
} from "@/editor/react/index.ts";
import { Header } from "./header.tsx";
import { Inspector } from "./inspector.tsx";
import { LeftPanel } from "./left-panel.tsx";
import { ShortcutsDialog } from "./shortcuts-dialog.tsx";
import { StatusBar } from "./status-bar.tsx";

function Workspace() {
  const [showsShortcuts, setShowsShortcuts] = useState(false);
  const showShortcuts = () => setShowsShortcuts(true);
  return (
    <SidebarProvider className="h-svh min-h-0 flex-col overflow-hidden [--footer-height:--spacing(8)] [--header-height:--spacing(12)]">
      <Header onShowShortcuts={showShortcuts} />
      <div className="flex min-h-0 flex-1">
        <LeftPanel />
        <SidebarInset className="min-w-0">
          <EditorFrame
            aria-label="Canvas"
            className="flex-1 bg-muted outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-inset data-panning:cursor-grab"
          >
            <EditorCanvas className="isolate flex flex-col ring-1 ring-border **:inert:transition-none **:data-node-empty:empty:min-h-20 **:data-node-empty:outline-1 **:data-node-empty:-outline-offset-1 **:data-node-empty:outline-dashed **:data-node-empty:outline-border **:data-node-empty:data-node-selected:outline-transparent **:data-node-dragging:opacity-40 **:data-node-over:ring-2 **:data-node-over:ring-blue-500 **:data-node-over:ring-inset">
              <EditorEmpty className="pointer-events-none absolute inset-0 grid place-items-center text-muted-foreground">
                Drop an element here
              </EditorEmpty>
              <EditorDropIndicator className="z-[1001] bg-blue-500 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:-translate-y-1/2 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:-translate-x-1/2" />
            </EditorCanvas>
            <EditorSelectionBoxes className="border border-dashed border-blue-500" />
            <EditorLasso className="border border-blue-500 bg-blue-500/10" />
          </EditorFrame>
        </SidebarInset>
        <Inspector />
      </div>
      <StatusBar onShowShortcuts={showShortcuts} />
      <ShortcutsDialog open={showsShortcuts} onOpenChange={setShowsShortcuts} />
      <Toaster />
    </SidebarProvider>
  );
}

export { Workspace };
