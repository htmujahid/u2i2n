import { createTreeController, visibleTreeRows, type TreeItemData } from "@ui-sdk/react/tree";
import { useEffect, useRef, useState } from "react";
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "@/components/ui/tree";
import type { EditorNode } from "@/editor/core/index.ts";
import { NodeLayer, NodeProvider, useEditor } from "@/editor/react/index.ts";
import { elements } from "@/elements/index.ts";
import { ElementIcon } from "./element-icon.tsx";
import { hintOf } from "./node-hint.ts";

const labelOf = (type: string) => elements.find(({ key }) => key === type)?.label ?? type;

// Without the name of the component it's in, as rows get narrow: "Menu button" in a Sidebar.
const shortLabelOf = (type: string, component: string) => {
  const label = labelOf(type);
  if (!label.startsWith(`${component} `)) return label;
  const rest = label.slice(component.length + 1);
  return rest[0].toUpperCase() + rest.slice(1);
};

const inToolbox = (type: string) =>
  elements.some((element) => element.key === type && "group" in element);

const toItem = ({ id, type, children }: EditorNode): TreeItemData => ({
  value: id,
  label: labelOf(type),
  ...(children.length > 0 && { children: children.map(toItem) }),
});

const branchesOf = (node: EditorNode): string[] =>
  node.children.length > 0 ? [node.id, ...node.children.flatMap(branchesOf)] : [];

// The nodes from the root to the one with the id, without that one.
const ancestorsOf = (node: EditorNode, id: string): string[] | null => {
  if (node.id === id) return [];
  for (const child of node.children) {
    const found = ancestorsOf(child, id);
    if (found) return [node.id, ...found];
  }
  return null;
};

// The canvas outlines the selected nodes in the same blue. Shows a drop as a line between rows, or around the row it goes into.
const rowStyles =
  "relative data-[selected]:bg-blue-500/20 data-node-dragging:not-data-drag-preview:opacity-40 data-drag-preview:mt-3 data-drag-preview:ml-3 data-drag-preview:w-fit! data-drag-preview:border data-drag-preview:bg-popover! data-drag-preview:ps-0 data-drag-preview:shadow-lg data-[node-drop=inside]:ring-1 data-[node-drop=inside]:ring-blue-500 data-[node-drop=inside]:ring-inset after:pointer-events-none after:absolute after:end-0 after:start-[calc(var(--tree-level)*--spacing(3.5)-var(--spacing)*2)] after:z-10 after:hidden after:h-0.5 after:bg-blue-500 data-[node-drop=before]:after:-top-px data-[node-drop=before]:after:block data-[node-drop=after]:after:-bottom-px data-[node-drop=after]:after:block data-[node-drop=first]:after:start-[calc((var(--tree-level)+1)*--spacing(3.5)-var(--spacing)*2)] data-[node-drop=first]:after:-bottom-px data-[node-drop=first]:after:block";

type LayerProps = {
  node: EditorNode;
  selected: string | null;
  // The label of the component it's a part of.
  component?: string;
};

function Layer({ node, selected, component = "" }: LayerProps) {
  const { id, type, props, children } = node;
  const row = useRef<HTMLDivElement>(null);
  const isSelected = id === selected;
  useEffect(() => {
    if (isSelected) row.current?.scrollIntoView({ block: "nearest" });
  }, [isSelected]);

  return (
    <TreeItem value={id} label={labelOf(type)}>
      <NodeProvider id={id}>
        <NodeLayer ref={row} render={<TreeItemLabel className={rowStyles} />}>
          {children.length > 0 ? <TreeItemIndicator /> : <span className="size-4 shrink-0" />}
          <ElementIcon type={type} className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="shrink-0">{shortLabelOf(type, component)}</span>
          <span className="truncate text-muted-foreground">{hintOf(props)}</span>
        </NodeLayer>
      </NodeProvider>
      {children.length > 0 && (
        <TreeGroup>
          {children.map((child) => (
            <Layer
              key={child.id}
              node={child}
              selected={selected}
              component={inToolbox(type) ? labelOf(type) : component}
            />
          ))}
        </TreeGroup>
      )}
    </TreeItem>
  );
}

// The page as a tree. What's selected here is selected on the canvas, and the other way around.
function Layers() {
  const { root, selected, select, selectMany, reveal, keydownLayers } = useEditor();
  const selectedIds = selected.map(({ id }) => id);
  // Several at once would each scroll the list to themselves.
  const selectedId = selectedIds.length === 1 ? selectedIds[0] : null;
  const [controller] = useState(createTreeController);

  // Kept as what's closed, so new branches start open.
  const [closed, setClosed] = useState<readonly string[]>([]);
  const [shown, setShown] = useState("");
  if (shown !== selectedIds.join(" ")) {
    setShown(selectedIds.join(" "));
    const around = selectedIds.flatMap((id) => ancestorsOf(root, id) ?? []);
    if (around.some((id) => closed.includes(id))) {
      setClosed(closed.filter((id) => !around.includes(id)));
    }
  }
  const branches = branchesOf(root);
  const items = [toItem(root)];
  const expanded = branches.filter((id) => !closed.includes(id));
  const lastPressed = useRef<string | null>(null);

  // With several to select, the tree adds every pressed row and the arrow keys only move the focus.
  // Here both select one, and it's Shift, Ctrl or Cmd that makes it more.
  const selectOnly = (id: string, { event }: { event?: Event }) => {
    if (!(event instanceof MouseEvent || event instanceof KeyboardEvent)) return;
    if (event.shiftKey || event.ctrlKey || event.metaKey) return;
    lastPressed.current = id;
    select(id);
    reveal(id);
  };

  // The tree loses where a range starts when the selection is set from here, so this finds it.
  const press = (id: string, details: { event?: Event }) => {
    const { event } = details;
    if (!(event instanceof MouseEvent) || !event.shiftKey) {
      selectOnly(id, details);
      return;
    }
    const rows = visibleTreeRows(items, expanded).map(({ item }) => item.value);
    const from = selectedIds.find((id) => id === lastPressed.current) ?? selectedIds[0] ?? id;
    const [start, end] = [rows.indexOf(from), rows.indexOf(id)].toSorted((a, b) => a - b);
    selectMany(rows.slice(Math.max(start, 0), end + 1));
  };

  return (
    <Tree
      aria-label="Layers"
      controller={controller}
      items={items}
      mode="multiple"
      value={selectedIds}
      onValueChange={(ids) => selectMany(Array.isArray(ids) ? ids : [])}
      onAction={press}
      onHighlight={selectOnly}
      expandOnPress={false}
      expanded={expanded}
      onExpandedChange={(expanded) => setClosed(branches.filter((id) => !expanded.includes(id)))}
      // Before the tree's own keys, which take some of the same.
      onKeyDownCapture={(event) => {
        if (!keydownLayers(event.nativeEvent)) return;
        event.stopPropagation();
        // The focused row may be gone or have moved.
        requestAnimationFrame(() => {
          const value = controller.getValue();
          const last = Array.isArray(value) ? value.at(-1) : value;
          if (last) controller.focus(last);
        });
      }}
    >
      <Layer node={root} selected={selectedId} />
    </Tree>
  );
}

export { Layers };
