import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { nodeLayer, useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { PopupLayer, PopupProvider, popupStyles } from "../popup.tsx";
import type { datePicker } from "./date-picker.ts";
import { useControl } from "./use-control.ts";

const longDate = new Intl.DateTimeFormat(undefined, { dateStyle: "long" });

function DatePickerView({ props, attributes }: ElementViewProps<typeof datePicker>) {
  const { mode, node } = useViewState();
  const [isOpen, setIsOpen] = useState(mode === "preview" && props.open);
  const [date, setDate] = useState<string | null>(null);
  const control = useControl(props.placeholder || "Date");
  return (
    <>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          {...control}
          render={
            <Button {...attributes} variant="outline" className="justify-start font-normal" />
          }
        >
          <CalendarIcon aria-hidden data-icon="inline-start" />
          {date ? (
            longDate.format(new Date(`${date}T00:00`))
          ) : (
            <span className="text-muted-foreground">{props.placeholder}</span>
          )}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar
            value={date}
            onValueChange={(value) => {
              setDate(typeof value === "string" ? value : null);
              setIsOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {mode === "canvas" && (
        <PopupProvider open={props.open}>
          <PopupLayer placement="below">
            <div {...nodeLayer(node.id)} className={cn(popupStyles, "shadow-md")}>
              <Calendar />
            </div>
          </PopupLayer>
        </PopupProvider>
      )}
    </>
  );
}

export { DatePickerView };
