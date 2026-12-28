import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import { viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";

const PopoverView = viewOfPopup(Popover);
const PopoverTriggerView = viewOfTrigger(PopoverTrigger);
const PopoverContentView = viewOfContent(PopoverContent, {
  placement: "below",
  className: "relative flex w-72 max-w-full flex-col gap-2.5 p-2.5 shadow-md",
});
const PopoverDescriptionView = viewOfText(PopoverDescription);
const PopoverHeaderView = viewOfGroup(PopoverHeader);
const PopoverTitleView = viewOfText(PopoverTitle);

export {
  PopoverView,
  PopoverContentView,
  PopoverDescriptionView,
  PopoverHeaderView,
  PopoverTitleView,
  PopoverTriggerView,
};
