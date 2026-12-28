import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { viewOfButton, viewOfGroup, viewOfMedia, viewOfText } from "../part-view.tsx";
import { viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";

const AlertDialogView = viewOfPopup(AlertDialog);
const AlertDialogTriggerView = viewOfTrigger(AlertDialogTrigger);
const AlertDialogContentView = viewOfContent(AlertDialogContent, {
  placement: "center",
  hasBackdrop: true,
  className: "relative grid w-96 max-w-full gap-4 p-4",
});
const AlertDialogActionView = viewOfButton(AlertDialogAction);
const AlertDialogCancelView = viewOfButton(AlertDialogCancel);
const AlertDialogDescriptionView = viewOfText(AlertDialogDescription);
const AlertDialogFooterView = viewOfGroup(AlertDialogFooter);
const AlertDialogHeaderView = viewOfGroup(AlertDialogHeader);
const AlertDialogMediaView = viewOfMedia(AlertDialogMedia);
const AlertDialogTitleView = viewOfText(AlertDialogTitle);

export {
  AlertDialogView,
  AlertDialogActionView,
  AlertDialogCancelView,
  AlertDialogContentView,
  AlertDialogDescriptionView,
  AlertDialogFooterView,
  AlertDialogHeaderView,
  AlertDialogMediaView,
  AlertDialogTitleView,
  AlertDialogTriggerView,
};
