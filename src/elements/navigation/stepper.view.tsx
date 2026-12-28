import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@ui-sdk/react/stepper";
import { CheckIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { shownParts } from "@/editor/core/index.ts";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import { ParentContext, usePartIndex } from "../parts.ts";
import type { stepper, stepperItem, stepperTitle } from "./stepper.ts";

function StepperView({ props, attributes, children }: ElementViewProps<typeof stepper>) {
  const { node } = useViewState();
  const current = shownParts(node, "stepper-item", props.active)[0]?.id;
  return (
    <Stepper
      // Starts over when the inspector changes the steps.
      key={`${current} ${node.children.length}`}
      {...attributes}
      aria-label="Steps"
      defaultValue={current}
      className="w-full text-xs"
    >
      <StepperList className="flex items-center gap-2">
        <ParentContext value={node}>{children}</ParentContext>
      </StepperList>
    </Stepper>
  );
}

function StepperItemView({ attributes, children }: ElementViewProps<typeof stepperItem>) {
  const { node } = useViewState();
  return (
    <StepperItem
      {...(attributes as Partial<ComponentProps<typeof StepperItem>>)}
      value={node.id}
      className="group/step flex items-center gap-2 not-last:flex-1"
    >
      <StepperTrigger className="flex items-center gap-2 outline-none focus-visible:underline">
        <StepperIndicator className="grid size-6 shrink-0 place-items-center border text-muted-foreground tabular-nums data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground data-current:border-primary data-current:text-foreground">
          <span className="in-data-complete:hidden">{usePartIndex() + 1}</span>
          <CheckIcon aria-hidden className="hidden size-3.5 in-data-complete:block" />
        </StepperIndicator>
        {children}
      </StepperTrigger>
      <StepperSeparator className="h-px min-w-3 flex-1 bg-border group-last/step:hidden data-complete:bg-primary" />
    </StepperItem>
  );
}

function StepperTitleView({ props, attributes }: ElementViewProps<typeof stepperTitle>) {
  return (
    <StepperTitle
      {...attributes}
      className="font-medium whitespace-nowrap data-upcoming:text-muted-foreground"
    >
      <PartText>{props.text}</PartText>
    </StepperTitle>
  );
}

export { StepperItemView, StepperTitleView, StepperView };
