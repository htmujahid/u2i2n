import type { ComponentProps } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { viewOfText } from "../part-view.tsx";
import { TextWithIcons } from "../text-with-icons.tsx";
import type { accordion, accordionItem, accordionTrigger } from "./accordion.ts";

function AccordionView({ attributes, children }: ElementViewProps<typeof accordion>) {
  const { node } = useViewState();
  const open = node.children.filter(({ props }) => props.open).map(({ id }) => id);
  return (
    // Starts over when an item is opened or closed in the inspector.
    <Accordion key={open.join(" ")} {...attributes} defaultValue={open} multiple>
      {children}
    </Accordion>
  );
}

function AccordionItemView({ attributes, children }: ElementViewProps<typeof accordionItem>) {
  const { node } = useViewState();
  return (
    <AccordionItem
      {...(attributes as Partial<ComponentProps<typeof AccordionItem>>)}
      value={node.id}
    >
      {children}
    </AccordionItem>
  );
}

function AccordionTriggerView({ props, attributes }: ElementViewProps<typeof accordionTrigger>) {
  return (
    <AccordionTrigger {...attributes}>
      <TextWithIcons {...props} />
    </AccordionTrigger>
  );
}

const AccordionContentView = viewOfText(AccordionContent);

export { AccordionContentView, AccordionItemView, AccordionTriggerView, AccordionView };
