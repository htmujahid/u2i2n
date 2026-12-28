import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import type { stat, statChange, statLabel, statValue } from "./stat.ts";

function StatView({ attributes, children }: ElementViewProps<typeof stat>) {
  return (
    <div {...attributes} className="flex flex-col gap-1">
      {children}
    </div>
  );
}

function StatLabelView({ props, attributes }: ElementViewProps<typeof statLabel>) {
  return (
    <div {...attributes} className="text-xs text-muted-foreground">
      <PartText>{props.text}</PartText>
    </div>
  );
}

function StatValueView({ props, attributes }: ElementViewProps<typeof statValue>) {
  return (
    <div {...attributes} className="text-2xl font-semibold tabular-nums">
      <PartText>{props.text}</PartText>
    </div>
  );
}

function StatChangeView({ props, attributes }: ElementViewProps<typeof statChange>) {
  return (
    <div {...attributes} className="flex items-center gap-1 text-xs text-muted-foreground">
      {props.trend === "up" && <TrendingUpIcon aria-label="Up" className="size-3.5" />}
      {props.trend === "down" && <TrendingDownIcon aria-label="Down" className="size-3.5" />}
      <PartText>{props.text}</PartText>
    </div>
  );
}

export { StatChangeView, StatLabelView, StatValueView, StatView };
