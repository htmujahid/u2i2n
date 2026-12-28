import { cn } from "cn";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { viewOfButton, viewOfGroup, viewOfText } from "../part-view.tsx";
import { PopupLayer, popupStyles, viewOfPopup, viewOfTrigger } from "../popup.tsx";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import type { sheetContent } from "./sheet.ts";

const sides = {
  left: "inset-y-0 left-0 w-3/4 max-w-sm",
  right: "inset-y-0 right-0 w-3/4 max-w-sm",
  top: "inset-x-0 top-0",
  bottom: "inset-x-0 bottom-0",
};

function SheetContentView({ props, attributes, children }: ElementViewProps<typeof sheetContent>) {
  const { mode } = useViewState();
  if (mode === "preview") {
    return (
      <SheetContent {...attributes} side={props.side}>
        <PartText>{props.text}</PartText>
        {children}
      </SheetContent>
    );
  }
  return (
    <PopupLayer placement="cover" hasBackdrop>
      <div
        {...attributes}
        data-node-layer=""
        className={cn(
          popupStyles,
          "flex flex-col",
          mode === "canvas" ? `absolute ${sides[props.side]}` : "relative w-64",
        )}
      >
        <PartText>{props.text}</PartText>
        {children}
        <Button variant="ghost" size="icon-sm" className="absolute end-3 top-3">
          <XIcon aria-hidden />
        </Button>
      </div>
    </PopupLayer>
  );
}

const SheetView = viewOfPopup(Sheet);
const SheetTriggerView = viewOfTrigger(SheetTrigger);
const SheetCloseView = viewOfButton(SheetClose);
const SheetDescriptionView = viewOfText(SheetDescription);
const SheetFooterView = viewOfText(SheetFooter);
const SheetHeaderView = viewOfGroup(SheetHeader);
const SheetTitleView = viewOfText(SheetTitle);

export {
  SheetView,
  SheetCloseView,
  SheetContentView,
  SheetDescriptionView,
  SheetFooterView,
  SheetHeaderView,
  SheetTitleView,
  SheetTriggerView,
};
