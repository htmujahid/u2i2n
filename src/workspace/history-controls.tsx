import { Redo2Icon, Undo2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorRedo, EditorUndo } from "@/editor/react/index.ts";
import { Hint } from "./hint.tsx";

function HistoryControls() {
  return (
    <div role="group" aria-label="History" className="flex items-center">
      <Hint label="Undo" keys="mod+z">
        <EditorUndo
          aria-label="Undo"
          className="aria-disabled:opacity-40"
          render={<Button variant="ghost" size="icon-sm" />}
        >
          <Undo2Icon />
        </EditorUndo>
      </Hint>
      <Hint label="Redo" keys="mod+shift+z">
        <EditorRedo
          aria-label="Redo"
          className="aria-disabled:opacity-40"
          render={<Button variant="ghost" size="icon-sm" />}
        >
          <Redo2Icon />
        </EditorRedo>
      </Hint>
    </div>
  );
}

export { HistoryControls };
