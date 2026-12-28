import type { ComponentProps } from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import type { resizable, resizableHandle, resizablePanel } from "./resizable.ts";

function ResizableView({ props, attributes, children }: ElementViewProps<typeof resizable>) {
  const { node } = useViewState();
  // Sizes are read when it starts, so new ones need a new start.
  const sizes = JSON.stringify(node.children.map(({ props }) => props.size));
  return (
    <ResizablePanelGroup
      key={`${props.orientation} ${sizes}`}
      {...attributes}
      orientation={props.orientation}
    >
      {children}
    </ResizablePanelGroup>
  );
}

function ResizablePanelView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof resizablePanel>) {
  return (
    <ResizablePanel
      {...(attributes as ComponentProps<typeof ResizablePanel>)}
      defaultSize={Number(props.size) || 50}
    >
      <PartText>{props.text}</PartText>
      {children}
    </ResizablePanel>
  );
}

function ResizableHandleView({ props, attributes }: ElementViewProps<typeof resizableHandle>) {
  return <ResizableHandle {...attributes} withHandle={props.grip} aria-label="Resize" />;
}

export { ResizableHandleView, ResizablePanelView, ResizableView };
