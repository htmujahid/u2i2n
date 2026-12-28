import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";

const TooltipView = viewOfPopup(Tooltip);
const TooltipTriggerView = viewOfTrigger(TooltipTrigger);
const TooltipContentView = viewOfContent(TooltipContent, {
  placement: "above",
  className:
    "inline-flex w-fit max-w-xs items-center gap-1.5 bg-foreground px-3 py-1.5 text-xs text-background ring-0",
});

export { TooltipView, TooltipContentView, TooltipTriggerView };
