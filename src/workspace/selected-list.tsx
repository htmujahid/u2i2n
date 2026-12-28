import { Trash2Icon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarContent, SidebarHeader } from "@/components/ui/sidebar";
import {
  EditorDeleteSelected,
  NodeDelete,
  NodeProvider,
  useEditor,
  useNode,
} from "@/editor/react/index.ts";
import { ElementIcon } from "./element-icon.tsx";
import { hintOf } from "./node-hint.ts";

function SelectedItem() {
  const { id, type, label, props, select } = useNode();
  const { reveal } = useEditor();
  if (!id || !type) return null;
  const hint = hintOf(props);
  const name = hint ? `${label} ${hint}` : label;
  return (
    <li className="flex h-8 items-center pe-1.5 hover:bg-muted/60 has-focus-visible:bg-muted/60">
      <button
        type="button"
        title="Edit only this one"
        onClick={() => {
          select();
          reveal(id);
        }}
        className="flex h-full min-w-0 flex-1 items-center gap-2 ps-3 text-start outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <ElementIcon type={type} className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="shrink-0">{label}</span>
        <span className="truncate text-muted-foreground">{hint}</span>
      </button>
      <NodeDelete
        aria-label={`Delete ${name}`}
        title="Delete"
        className="text-muted-foreground hover:text-destructive"
        render={<Button variant="ghost" size="icon-sm" />}
      >
        <Trash2Icon />
      </NodeDelete>
    </li>
  );
}

// In place of the properties when more than one is selected.
function SelectedList() {
  const { selected, select } = useEditor();
  return (
    <>
      <SidebarHeader className="h-11 flex-row items-center border-b px-3 py-0">
        <h2 className="text-sm font-medium">{selected.length} elements selected</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Unselect all"
          title="Unselect all"
          className="ms-auto -me-1.5 text-muted-foreground"
          onClick={() => select(null)}
        >
          <XIcon />
        </Button>
      </SidebarHeader>
      <SidebarContent>
        <ul aria-label="Selected elements" className="py-1 text-xs">
          {selected.map(({ id }) => (
            <NodeProvider key={id} id={id}>
              <SelectedItem />
            </NodeProvider>
          ))}
        </ul>
      </SidebarContent>
      <div className="border-t p-3">
        <EditorDeleteSelected
          render={<Button variant="destructive" size="sm" className="w-full" />}
        >
          <Trash2Icon />
          Delete all {selected.length}
        </EditorDeleteSelected>
      </div>
    </>
  );
}

export { SelectedList };
