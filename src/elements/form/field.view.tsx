import { useId, type ComponentProps } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import type { field, fieldLabel, fieldLegend, fieldSeparator } from "./field.ts";
import { FieldContext, useFieldLabel } from "./use-control.ts";

function FieldView({ props, attributes, children }: ElementViewProps<typeof field>) {
  return (
    <Field
      {...(attributes as ComponentProps<typeof Field>)}
      orientation={props.orientation}
      data-invalid={props.invalid || undefined}
    >
      <FieldContext value={useId()}>{children}</FieldContext>
    </Field>
  );
}

function FieldLabelView({ props, attributes }: ElementViewProps<typeof fieldLabel>) {
  return (
    <FieldLabel {...attributes} {...useFieldLabel()}>
      <PartText>{props.text}</PartText>
    </FieldLabel>
  );
}

function FieldSeparatorView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof fieldSeparator>) {
  const { node } = useViewState();
  // With nothing in it, it's only a line.
  const hasContent = props.text || node.children.length > 0;
  return (
    <FieldSeparator {...attributes}>
      {hasContent && (
        <>
          <PartText>{props.text}</PartText>
          {children}
        </>
      )}
    </FieldSeparator>
  );
}

function FieldLegendView({ props, attributes }: ElementViewProps<typeof fieldLegend>) {
  return (
    <FieldLegend {...attributes} variant={props.variant}>
      <PartText>{props.text}</PartText>
    </FieldLegend>
  );
}

const FieldContentView = viewOfGroup(FieldContent);
const FieldTitleView = viewOfText(FieldTitle);
const FieldDescriptionView = viewOfText(FieldDescription);
const FieldErrorView = viewOfText(FieldError);
const FieldGroupView = viewOfGroup(FieldGroup);
const FieldSetView = viewOfGroup(FieldSet);

export {
  FieldContentView,
  FieldDescriptionView,
  FieldErrorView,
  FieldGroupView,
  FieldLabelView,
  FieldLegendView,
  FieldSeparatorView,
  FieldSetView,
  FieldTitleView,
  FieldView,
};
