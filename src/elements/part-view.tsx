import type { ComponentType, ReactElement, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "./button-label.tsx";
import type { Icons } from "./icon-props.ts";
import { NamedIcon } from "./icons.tsx";
import { PartText } from "./part-text.tsx";

// The views of simple parts, from the shadcn component each one is.

type Part = ComponentType<{ children?: ReactNode }>;
type ViewProps<Props = unknown> = Pick<ElementViewProps, "attributes" | "children"> & {
  props: Props;
};

const viewOfText = (Component: Part) =>
  function TextPart({ props, attributes, children }: ViewProps<{ text: string }>) {
    return (
      <Component {...attributes}>
        <PartText>{props.text}</PartText>
        {children}
      </Component>
    );
  };

const viewOfGroup = (Component: Part) =>
  function GroupPart({ attributes, children }: ViewProps) {
    return <Component {...attributes}>{children}</Component>;
  };

const viewOfShape = (Component: ComponentType) =>
  function ShapePart({ attributes }: ViewProps) {
    return <Component {...attributes} />;
  };

type LabelProps = Icons & { text: string };

const viewOfLabel = (Component: Part) =>
  function LabelPart({ props, attributes, children }: ViewProps<LabelProps>) {
    return (
      <Component {...attributes}>
        <ButtonLabel {...props} label={props.text} />
        {children}
      </Component>
    );
  };

type Variant = "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";

const viewOfButton = (Component: ComponentType<{ render?: ReactElement; children?: ReactNode }>) =>
  function ButtonPart({ props, attributes }: ViewProps<LabelProps & { variant: Variant }>) {
    return (
      <Component render={<Button {...attributes} variant={props.variant} />}>
        <ButtonLabel {...props} label={props.text} />
      </Component>
    );
  };

const viewOfMedia = (Component: Part) =>
  function MediaPart({ props, attributes, children }: ViewProps<{ icon: string }>) {
    return (
      <Component {...attributes}>
        <NamedIcon name={props.icon} />
        {children}
      </Component>
    );
  };

export { viewOfButton, viewOfGroup, viewOfLabel, viewOfMedia, viewOfShape, viewOfText };
