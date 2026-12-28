import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { viewOfShape, viewOfText } from "../part-view.tsx";
import type { progress } from "./progress.ts";

function ProgressView({ props, attributes, children }: ElementViewProps<typeof progress>) {
  const { node } = useViewState();
  const hasLabel = node.children.some(({ type }) => type === "progress-label");
  return (
    <Progress
      {...attributes}
      aria-label={hasLabel ? undefined : "Progress"}
      value={Number(props.value)}
    >
      {children}
    </Progress>
  );
}

const ProgressLabelView = viewOfText(ProgressLabel);
const ProgressValueView = viewOfShape(ProgressValue);

export { ProgressLabelView, ProgressValueView, ProgressView };
