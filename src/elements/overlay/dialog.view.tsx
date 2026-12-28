import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { viewOfButton, viewOfGroup, viewOfText } from "../part-view.tsx";
import { viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";

const DialogView = viewOfPopup(Dialog);
const DialogTriggerView = viewOfTrigger(DialogTrigger);
const DialogContentView = viewOfContent(DialogContent, {
  placement: "center",
  hasBackdrop: true,
  className: "relative grid w-96 max-w-full gap-4 p-4",
  extra: (
    <Button variant="ghost" size="icon-sm" className="absolute end-2 top-2">
      <XIcon aria-hidden />
    </Button>
  ),
});
const DialogCloseView = viewOfButton(DialogClose);
const DialogDescriptionView = viewOfText(DialogDescription);
const DialogFooterView = viewOfText(DialogFooter);
const DialogHeaderView = viewOfGroup(DialogHeader);
const DialogTitleView = viewOfText(DialogTitle);

export {
  DialogView,
  DialogCloseView,
  DialogContentView,
  DialogDescriptionView,
  DialogFooterView,
  DialogHeaderView,
  DialogTitleView,
  DialogTriggerView,
};
