import { formatShortcut } from "@ui-sdk/core/shortcuts";
import type { ComponentProps, ReactElement } from "react";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type HintProps = {
  label: string;
  // Shown the way the person's platform writes them.
  keys?: string;
  side?: ComponentProps<typeof TooltipContent>["side"];
  children: ReactElement;
};

// What an icon button does, and its shortcut. The button still needs its own `aria-label`.
function Hint({ label, keys, side = "bottom", children }: HintProps) {
  return (
    <Tooltip delay={400}>
      <TooltipTrigger render={children} />
      <TooltipContent side={side}>
        {label}
        {keys && <Kbd>{formatShortcut(keys)}</Kbd>}
      </TooltipContent>
    </Tooltip>
  );
}

export { Hint };
