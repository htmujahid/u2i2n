import { cn } from "cn";
import {
  createContext,
  useContext,
  useMemo,
  type ComponentType,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  nodeBackdrop,
  PagePopup,
  useViewState,
  type ElementViewProps,
  type PagePopupProps,
} from "@/editor/react/index.ts";
import { PartText } from "./part-text.tsx";
import { viewOfButton } from "./part-view.tsx";

// The colors and outline that shadcn's popups share.
const popupStyles = "bg-popover text-xs/relaxed text-popover-foreground ring-1 ring-foreground/10";

// What the toolbox shows. Mostly the popup says more about the element than its trigger.
type PopupThumbnail = "popup" | "trigger";

type Popup = { id: string; open: boolean; thumbnail: PopupThumbnail };

const PopupContext = createContext<Popup | null>(null);

const usePopup = () => {
  const popup = useContext(PopupContext);
  if (!popup) throw new Error("A part of a popup needs the popup around it.");
  return popup;
};

type PopupProviderProps = { open: boolean; thumbnail?: PopupThumbnail; children?: ReactNode };

function PopupProvider({ open, thumbnail = "popup", children }: PopupProviderProps) {
  const { id } = useViewState().node;
  const popup = useMemo(() => ({ id, open, thumbnail }), [id, open, thumbnail]);
  return <PopupContext value={popup}>{children}</PopupContext>;
}

type RootProps = { defaultOpen?: boolean; children?: ReactNode };

// A shadcn root draws nothing, so the element gets a box around its trigger. On the canvas the real
// one stays closed: it's there for its parts, and only the `open` prop shows the content.
const viewOfPopup = (Root: ComponentType<RootProps>, thumbnail?: PopupThumbnail) =>
  function PopupRoot({
    props,
    attributes,
    children,
  }: Pick<ElementViewProps, "attributes" | "children"> & { props: { open: boolean } }) {
    const { mode } = useViewState();
    return (
      <Root defaultOpen={mode === "preview" && props.open}>
        <div {...attributes} className="flex">
          <PopupProvider open={props.open} thumbnail={thumbnail}>
            {children}
          </PopupProvider>
        </div>
      </Root>
    );
  };

const viewOfTrigger = (Trigger: ComponentType<{ render?: ReactElement; children?: ReactNode }>) => {
  const TriggerButton = viewOfButton(Trigger);
  return function PopupTrigger(props: Parameters<typeof TriggerButton>[0]) {
    const { mode } = useViewState();
    const { thumbnail } = usePopup();
    return mode === "thumbnail" && thumbnail === "popup" ? null : <TriggerButton {...props} />;
  };
};

type PopupLayerProps = Omit<PagePopupProps, "anchorId"> & {
  // Dims the page behind it, like a dialog.
  hasBackdrop?: boolean;
};

// Where the content of a popup is on the canvas, instead of above the whole window.
function PopupLayer({ hasBackdrop = false, children, ...layer }: PopupLayerProps) {
  const { mode } = useViewState();
  const { id, open, thumbnail } = usePopup();
  if (mode === "thumbnail") return thumbnail === "popup" ? children : null;
  if (!open) return null;
  return (
    <>
      {hasBackdrop && (
        <PagePopup placement="cover">
          <div {...nodeBackdrop(id)} className="absolute inset-0 bg-black/20" />
        </PagePopup>
      )}
      <PagePopup {...layer} anchorId={id}>
        {children}
      </PagePopup>
    </>
  );
}

type ContentOptions = Omit<PopupLayerProps, "children"> & {
  // How the shadcn component looks, as the real one only shows above the window. The toolbox can
  // have another look, as it has no page to be at the side of.
  className: string;
  thumbnailClassName?: string;
  // What it draws besides its children, like a button to close it.
  extra?: ReactNode;
};

// Some have no words of their own, like a menu.
type ContentProps = Pick<ElementViewProps, "props" | "attributes" | "children">;

const viewOfContent = (
  Content: ComponentType<{ children?: ReactNode }>,
  { className, thumbnailClassName = className, extra, ...layer }: ContentOptions,
) =>
  function PopupContent({ props, attributes, children }: ContentProps) {
    const text = props.text as string | undefined;
    const { mode } = useViewState();
    if (mode === "preview") {
      return (
        <Content {...attributes}>
          <PartText>{text}</PartText>
          {children}
        </Content>
      );
    }
    return (
      <PopupLayer {...layer}>
        <div
          {...attributes}
          data-node-layer=""
          className={cn(popupStyles, mode === "canvas" ? className : thumbnailClassName)}
        >
          <PartText>{text}</PartText>
          {children}
          {extra}
        </div>
      </PopupLayer>
    );
  };

export { PopupLayer, PopupProvider, popupStyles, viewOfContent, viewOfPopup, viewOfTrigger };
