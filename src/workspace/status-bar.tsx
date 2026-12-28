import { KeyboardIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useEditor } from "@/editor/react/index.ts";
import { Hint } from "./hint.tsx";
import { SelectedPath } from "./selected-path.tsx";
import { ZoomControls } from "./zoom-controls.tsx";

const divider = "data-vertical:h-3.5 data-vertical:self-auto";

// About the canvas: where the selection is, what's on the page, and how it's looked at.
function StatusBar({ onShowShortcuts }: { onShowShortcuts: () => void }) {
  const { count, device } = useEditor();
  return (
    <footer className="flex h-(--footer-height) shrink-0 items-center gap-4 border-t bg-background px-2 text-xs text-muted-foreground">
      <SelectedPath />
      <div className="ms-auto flex shrink-0 items-center gap-2">
        <span className="tabular-nums max-md:hidden">
          {count === 1 ? "1 element" : `${count} elements`}
        </span>
        <Separator orientation="vertical" className={`${divider} max-md:hidden`} />
        <span className="tabular-nums max-md:hidden">{device.width} px wide</span>
        <Separator orientation="vertical" className={`${divider} max-md:hidden`} />
        <Hint label="Keyboard shortcuts" side="top">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Keyboard shortcuts"
            onClick={onShowShortcuts}
          >
            <KeyboardIcon />
          </Button>
        </Hint>
        <Separator orientation="vertical" className={divider} />
        <ZoomControls />
      </div>
    </footer>
  );
}

export { StatusBar };
