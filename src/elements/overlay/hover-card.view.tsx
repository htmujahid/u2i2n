import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";

const HoverCardView = viewOfPopup(HoverCard);
const HoverCardTriggerView = viewOfTrigger(HoverCardTrigger);
const HoverCardContentView = viewOfContent(HoverCardContent, {
  placement: "below",
  className: "relative w-64 max-w-full p-2.5 shadow-md",
});

export { HoverCardView, HoverCardContentView, HoverCardTriggerView };
