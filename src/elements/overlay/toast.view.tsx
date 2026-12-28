import { cn } from "cn";
import { XIcon } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { createToaster, Toaster } from "@/components/ui/toast";
import { nodeLayer, useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { PopupLayer, PopupProvider, popupStyles } from "../popup.tsx";
import type { toast } from "./toast.ts";
import { ButtonLabel } from "../button-label.tsx";

const iconOf = {
  default: "",
  success: "success",
  info: "info",
  warning: "warning",
  error: "close",
};

type ToastProps = ElementViewProps<typeof toast>["props"];

const show = (
  toaster: ReturnType<typeof createToaster<ReactNode>>,
  { type, title, description, action }: ToastProps,
) =>
  toaster(title, {
    type: type === "default" ? undefined : type,
    description,
    action: action ? { label: action, onAction: () => {} } : undefined,
  });

function ToastButton({ props, attributes }: ElementViewProps<typeof toast>) {
  const [toaster] = useState(() => createToaster<ReactNode>());
  useEffect(() => {
    if (props.open) show(toaster, props);
    return () => toaster.dismiss();
  }, [toaster, props]);
  return (
    <>
      <Button {...attributes} variant={props.variant} onClick={() => show(toaster, props)}>
        <ButtonLabel {...props} label={props.text} />
      </Button>
      <Toaster toaster={toaster} />
    </>
  );
}

function ToastView({ props, attributes }: ElementViewProps<typeof toast>) {
  const { mode, node } = useViewState();
  if (mode === "preview") return <ToastButton props={props} attributes={attributes} />;
  return (
    <PopupProvider open={props.open}>
      {mode === "canvas" && (
        <Button {...attributes} variant={props.variant}>
          <ButtonLabel {...props} label={props.text} />
        </Button>
      )}
      <PopupLayer placement="below">
        <div
          {...nodeLayer(node.id)}
          className={cn(
            popupStyles,
            "flex w-80 items-center gap-3 p-4 shadow-lg",
            mode === "canvas" && "max-w-full",
          )}
        >
          <NamedIcon name={iconOf[props.type]} className="size-4 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
            <span className="font-medium">{props.title}</span>
            {props.description && (
              <span className="text-muted-foreground">{props.description}</span>
            )}
          </div>
          {props.action && (
            <Button variant="outline" size="sm">
              {props.action}
            </Button>
          )}
          <XIcon className="size-4 shrink-0 text-muted-foreground" />
        </div>
      </PopupLayer>
    </PopupProvider>
  );
}

export { ToastView };
