import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTitle,
} from "@ui-sdk/react/timeline";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import type {
  timeline,
  timelineConnector,
  timelineDescription,
  timelineItem,
  timelineMarker,
  timelineTitle,
} from "./timeline.ts";

function TimelineView({ attributes, children }: ElementViewProps<typeof timeline>) {
  return (
    <Timeline {...attributes} aria-label="Timeline" className="flex flex-col">
      {children}
    </Timeline>
  );
}

function TimelineItemView({ attributes, children }: ElementViewProps<typeof timelineItem>) {
  return (
    <TimelineItem
      {...attributes}
      className="group relative flex flex-col gap-0.5 pb-5 ps-6 last:pb-0"
    >
      {children}
    </TimelineItem>
  );
}

function TimelineMarkerView({ attributes }: ElementViewProps<typeof timelineMarker>) {
  return (
    <TimelineMarker
      {...attributes}
      className="absolute start-0.5 top-1 size-2.5 rounded-full bg-foreground"
    />
  );
}

function TimelineConnectorView({ attributes }: ElementViewProps<typeof timelineConnector>) {
  return (
    <TimelineConnector
      {...attributes}
      className="absolute start-[6.5px] top-5 -bottom-0.5 w-px bg-border group-last:hidden"
    />
  );
}

function TimelineTitleView({ props, attributes }: ElementViewProps<typeof timelineTitle>) {
  return (
    <TimelineTitle {...attributes} className="font-medium">
      <PartText>{props.text}</PartText>
    </TimelineTitle>
  );
}

function TimelineDescriptionView({
  props,
  attributes,
}: ElementViewProps<typeof timelineDescription>) {
  return (
    <TimelineDescription {...attributes} className="text-xs text-muted-foreground">
      <PartText>{props.text}</PartText>
    </TimelineDescription>
  );
}

export {
  TimelineConnectorView,
  TimelineDescriptionView,
  TimelineItemView,
  TimelineMarkerView,
  TimelineTitleView,
  TimelineView,
};
