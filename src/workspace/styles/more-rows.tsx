import { ChevronRightIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import type { StyleProperty } from "@/editor/core/index.ts";
import { useStyles } from "./use-styles.ts";

type MoreRowsProps = { properties: readonly StyleProperty[]; children: ReactNode };

// Rows few people need. They start open when one of them was changed.
function MoreRows({ properties, children }: MoreRowsProps) {
  const { isChanged } = useStyles();
  const [isOpen, setOpen] = useState(properties.some(isChanged));
  return (
    <Collapsible open={isOpen} onOpenChange={(open) => setOpen(open)}>
      <CollapsibleTrigger className="group/more flex h-7 items-center gap-1 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline">
        <ChevronRightIcon
          aria-hidden
          className="size-3.5 transition-transform group-aria-expanded/more:rotate-90"
        />
        {isOpen ? "Less" : "More"}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1.5 pt-1.5">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export { MoreRows };
