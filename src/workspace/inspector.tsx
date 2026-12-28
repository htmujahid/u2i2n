import { CopyIcon, EyeOffIcon, MousePointerClickIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Sidebar, SidebarContent, SidebarHeader } from "@/components/ui/sidebar";
import { NodeDelete, NodeFields, SelectedNode, useEditor, useNode } from "@/editor/react/index.ts";
import { ElementIcon } from "./element-icon.tsx";
import { fields } from "./fields.tsx";
import { InspectorSection, InspectorSections } from "./inspector-section.tsx";
import { SelectedList } from "./selected-list.tsx";
import { StylePanel } from "./styles/style-panel.tsx";

function InspectorHeader() {
  const { type, label, canDuplicate, duplicate } = useNode();
  return (
    <SidebarHeader className="h-11 flex-row items-center border-b px-3 py-0">
      {type && (
        <span className="grid size-6 place-items-center bg-muted">
          <ElementIcon type={type} className="size-3.5" />
        </span>
      )}
      <h2 className="text-sm font-medium">{label}</h2>
      {canDuplicate && (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Duplicate"
          title="Duplicate"
          className="ms-auto text-muted-foreground"
          onClick={duplicate}
        >
          <CopyIcon />
        </Button>
      )}
      <NodeDelete
        aria-label="Delete"
        title="Delete"
        className={cn(
          "-me-1.5 text-muted-foreground hover:text-destructive",
          !canDuplicate && "ms-auto",
        )}
        render={<Button variant="ghost" size="icon-sm" />}
      >
        <Trash2Icon />
      </NodeDelete>
    </SidebarHeader>
  );
}

// Adds a part, as the toolbox doesn't have them: one that was deleted, like a card's footer, or
// another tab from a tab.
function Parts() {
  const { addableParts } = useNode();
  const { insert } = useEditor();
  if (addableParts.length === 0) return null;
  return (
    <InspectorSection label="Parts">
      {addableParts.map(({ key, label }) => (
        <Button key={key} variant="outline" size="sm" onClick={() => insert(key)}>
          <PlusIcon />
          Add {label.toLowerCase()}
        </Button>
      ))}
    </InspectorSection>
  );
}

// For one selected in the layers, or a tab that isn't the active one. Selecting never opens
// anything, so this says why it can't be seen.
function HiddenNote() {
  const { isHidden, show } = useNode();
  if (!isHidden) return null;
  return (
    <div className="flex items-center gap-2 border-b bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
      <EyeOffIcon aria-hidden className="size-3.5 shrink-0" />
      Hidden on the canvas
      <Button variant="outline" size="sm" className="ms-auto" onClick={show}>
        Show
      </Button>
    </div>
  );
}

function NothingSelected() {
  const { root, select } = useEditor();
  return (
    <div className="m-auto flex max-w-52 flex-col items-center gap-3 text-center text-xs text-muted-foreground">
      <MousePointerClickIcon aria-hidden className="size-5" />
      <p>Nothing selected. Click an element on the page to edit it.</p>
      <Button variant="outline" size="sm" onClick={() => select(root.id)}>
        Edit the page
      </Button>
    </div>
  );
}

// About the selected element, or a list of them when there are more.
function Inspector() {
  const { selected } = useEditor();
  return (
    <InspectorSections>
      <Sidebar collapsible="none" className="h-auto w-72 shrink-0 border-s bg-background">
        <SelectedNode fallback={selected.length > 1 ? <SelectedList /> : <NothingSelected />}>
          <InspectorHeader />
          <SidebarContent className="gap-0">
            <HiddenNote />
            <NodeFields
              components={fields}
              renderGroup={(group, children) => (
                <InspectorSection key={group} label={group}>
                  {children}
                </InspectorSection>
              )}
            />
            <Parts />
            <StylePanel />
          </SidebarContent>
        </SelectedNode>
      </Sidebar>
    </InspectorSections>
  );
}

export { Inspector };
