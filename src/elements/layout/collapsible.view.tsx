import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfButton, viewOfText } from "../part-view.tsx";
import type { collapsible } from "./collapsible.ts";

function CollapsibleView({ props, attributes, children }: ElementViewProps<typeof collapsible>) {
  return (
    <Collapsible {...attributes} defaultOpen={props.open}>
      {children}
    </Collapsible>
  );
}

const CollapsibleTriggerView = viewOfButton(CollapsibleTrigger);
const CollapsibleContentView = viewOfText(CollapsibleContent);

export { CollapsibleContentView, CollapsibleTriggerView, CollapsibleView };
