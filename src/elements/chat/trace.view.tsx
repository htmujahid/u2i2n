import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfMedia, viewOfText } from "../part-view.tsx";
import type { traceCollapsible, traceLine } from "./trace.ts";

function TraceLineView({ props, attributes, children }: ElementViewProps<typeof traceLine>) {
  return (
    <TraceLine {...attributes} status={props.status === "done" ? undefined : props.status}>
      {children}
    </TraceLine>
  );
}

function TraceCollapsibleView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof traceCollapsible>) {
  return (
    <TraceCollapsible {...attributes} defaultOpen={props.open}>
      {children}
    </TraceCollapsible>
  );
}

const TraceView = viewOfGroup(Trace);
const TraceIconView = viewOfMedia(TraceIcon);
const TraceTitleView = viewOfText(TraceTitle);
const TraceDescriptionView = viewOfText(TraceDescription);
const TraceCollapsibleTriggerView = viewOfGroup(TraceCollapsibleTrigger);
const TraceCollapsibleContentView = viewOfText(TraceCollapsibleContent);

export {
  TraceCollapsibleContentView,
  TraceCollapsibleTriggerView,
  TraceCollapsibleView,
  TraceDescriptionView,
  TraceIconView,
  TraceLineView,
  TraceTitleView,
  TraceView,
};
