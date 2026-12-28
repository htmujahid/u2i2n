import { ChevronRightIcon } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

type ClosedSections = { closed: readonly string[]; toggle: (label: string) => void };

const SectionsContext = createContext<ClosedSections>({ closed: [], toggle: () => {} });

// Sections stay open or closed while other elements are selected.
function InspectorSections({ children }: { children: ReactNode }) {
  const [closed, setClosed] = useState<readonly string[]>(["Effects"]);
  const toggle = (label: string) =>
    setClosed((closed) =>
      closed.includes(label) ? closed.filter((name) => name !== label) : [...closed, label],
    );
  return <SectionsContext value={{ closed, toggle }}>{children}</SectionsContext>;
}

type InspectorSectionProps = { label: string; isChanged?: boolean; children: ReactNode };

function InspectorSection({ label, isChanged = false, children }: InspectorSectionProps) {
  const { closed, toggle } = useContext(SectionsContext);
  return (
    <Collapsible
      open={!closed.includes(label)}
      onOpenChange={() => toggle(label)}
      className="border-b"
    >
      <CollapsibleTrigger className="group/section flex h-9 w-full items-center gap-1.5 px-3 text-xs font-medium outline-none hover:bg-muted/60 focus-visible:bg-muted">
        {label}
        {isChanged && <span className="size-1 rounded-full bg-blue-500" />}
        <ChevronRightIcon
          aria-hidden
          className="ms-auto size-3.5 text-muted-foreground transition-transform group-aria-expanded/section:rotate-90"
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1.5 px-3 pt-0.5 pb-3.5">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export { InspectorSection, InspectorSections };
