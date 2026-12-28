import type { ComponentProps } from "react";
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "@/components/ui/tree";
import type { EditorNode } from "@/editor/core/index.ts";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { partsOf } from "../parts.ts";
import type { tree, treeItem } from "./tree.ts";

type Item = { value: string; label: string; children?: Item[] };

const itemsOf = ({ children }: EditorNode): Item[] =>
  children.map((child) => ({
    value: child.id,
    label: child.props.text as string,
    children: child.children.length > 0 ? itemsOf(child) : undefined,
  }));

function TreeView({ attributes, children }: ElementViewProps<typeof tree>) {
  const { node } = useViewState();
  const open = partsOf(node, "tree-item")
    .filter(({ props, children }) => props.open && children.length > 0)
    .map(({ id }) => id);
  return (
    <Tree
      // Starts over when an item is opened or closed in the inspector.
      key={open.join(" ")}
      {...(attributes as Partial<ComponentProps<typeof Tree>>)}
      aria-label="Tree"
      items={itemsOf(node)}
      defaultExpanded={open}
    >
      {children}
    </Tree>
  );
}

function TreeItemView({ props, attributes, children }: ElementViewProps<typeof treeItem>) {
  const { node } = useViewState();
  const isFolder = node.children.length > 0;
  return (
    <TreeItem
      {...(attributes as Partial<ComponentProps<typeof TreeItem>>)}
      value={node.id}
      label={props.text}
    >
      <TreeItemLabel>
        {isFolder ? <TreeItemIndicator /> : <span className="size-4 shrink-0" />}
        <NamedIcon
          name={props.icon || (isFolder ? "folder" : "file")}
          className="size-3.5 text-muted-foreground"
        />
        {props.text}
      </TreeItemLabel>
      {isFolder && <TreeGroup>{children}</TreeGroup>}
    </TreeItem>
  );
}

export { TreeItemView, TreeView };
