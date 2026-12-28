import { useSyncExternalStore } from "react";
import type { PropValues } from "../core/index.ts";
import { useNodeHandle } from "./context.ts";

// The node around the component: its own on the canvas, the selected one in the inspector.
const useNode = <Props extends PropValues = PropValues>() => {
  const { instance, api } = useNodeHandle();
  const { node, label, isRoot, isSelected, isDragging, isHidden, canDuplicate } =
    useSyncExternalStore(instance.subscribe, instance.get);

  return {
    id: node?.id,
    type: node?.type,
    label,
    props: (node?.props ?? {}) as Props,
    children: node?.children ?? [],
    isRoot,
    isSelected,
    isDragging,
    isHidden,
    canDuplicate,
    addableParts: api.addableParts(),
    setProps: api.setProps as (props: Partial<Props>) => void,
    select: api.select,
    show: api.show,
    duplicate: api.duplicate,
    remove: api.remove,
  };
};

export { useNode };
