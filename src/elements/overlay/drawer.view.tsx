import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { viewOfButton, viewOfGroup, viewOfText } from "../part-view.tsx";
import { viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";

const DrawerView = viewOfPopup(Drawer);
const DrawerTriggerView = viewOfTrigger(DrawerTrigger);
const DrawerContentView = viewOfContent(DrawerContent, {
  placement: "cover",
  hasBackdrop: true,
  className: "absolute inset-x-0 bottom-0 flex flex-col",
  thumbnailClassName: "flex w-72 flex-col",
});
const DrawerCloseView = viewOfButton(DrawerClose);
const DrawerDescriptionView = viewOfText(DrawerDescription);
const DrawerFooterView = viewOfText(DrawerFooter);
const DrawerHeaderView = viewOfGroup(DrawerHeader);
const DrawerTitleView = viewOfText(DrawerTitle);

export {
  DrawerView,
  DrawerCloseView,
  DrawerContentView,
  DrawerDescriptionView,
  DrawerFooterView,
  DrawerHeaderView,
  DrawerTitleView,
  DrawerTriggerView,
};
