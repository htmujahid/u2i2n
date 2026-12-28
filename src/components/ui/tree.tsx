import * as TreePrimitive from "@ui-sdk/react/tree";
import { cn } from "cn";
import { ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";

function Tree({ className, ...props }: ComponentProps<typeof TreePrimitive.Tree>) {
  return <TreePrimitive.Tree className={cn("flex flex-col text-xs", className)} {...props} />;
}

function TreeItem({ className, ...props }: ComponentProps<typeof TreePrimitive.TreeItem>) {
  return (
    <TreePrimitive.TreeItem
      className={cn(
        "outline-none focus-visible:*:data-[slot=tree-label]:ring-1 focus-visible:*:data-[slot=tree-label]:ring-ring focus-visible:*:data-[slot=tree-label]:ring-inset",
        className,
      )}
      {...props}
    />
  );
}

// Every row is as wide as the tree, and what's in it moves in by its level.
function TreeItemLabel({
  className,
  ...props
}: ComponentProps<typeof TreePrimitive.TreeItemLabel>) {
  return (
    <TreePrimitive.TreeItemLabel
      className={cn(
        "flex h-7 cursor-default items-center gap-1.5 ps-[calc(var(--tree-level)*--spacing(3.5)-var(--spacing)*2)] pe-2 select-none not-data-[selected]:hover:bg-muted/60 data-[selected]:bg-accent data-[selected]:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

function TreeItemIndicator({
  className,
  ...props
}: Omit<ComponentProps<typeof TreePrimitive.TreeItemIndicator>, "children">) {
  return (
    <TreePrimitive.TreeItemIndicator
      className={cn(
        "grid size-4 shrink-0 place-items-center text-muted-foreground transition-transform data-expanded:rotate-90 [&_svg]:size-3",
        className,
      )}
      {...props}
    >
      <ChevronRightIcon aria-hidden />
    </TreePrimitive.TreeItemIndicator>
  );
}

const TreeGroup = TreePrimitive.TreeGroup;

export { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel };
