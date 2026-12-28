import type { ComponentProps } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import { NamedIcon } from "../icons.tsx";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import type {
  inputGroupAddon,
  inputGroupButton,
  inputGroupIcon,
  inputGroupInput,
  inputGroupTextarea,
} from "./input-group.ts";
import { useControl } from "./use-control.ts";

function InputGroupInputView({ props, attributes }: ElementViewProps<typeof inputGroupInput>) {
  const control = useControl(props.placeholder || "Input");
  return (
    <InputGroupInput
      {...attributes}
      {...control}
      type={props.type}
      placeholder={props.placeholder}
    />
  );
}

function InputGroupTextareaView({
  props,
  attributes,
}: ElementViewProps<typeof inputGroupTextarea>) {
  const control = useControl(props.placeholder || "Textarea");
  return <InputGroupTextarea {...attributes} {...control} placeholder={props.placeholder} />;
}

function InputGroupAddonView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof inputGroupAddon>) {
  return (
    <InputGroupAddon
      {...(attributes as ComponentProps<typeof InputGroupAddon>)}
      align={props.align}
    >
      {children}
    </InputGroupAddon>
  );
}

function InputGroupIconView({ props, attributes }: ElementViewProps<typeof inputGroupIcon>) {
  return <NamedIcon {...attributes} name={props.icon} />;
}

const iconSizes = { xs: "icon-xs", sm: "icon-sm" } as const;

function InputGroupButtonView({ props, attributes }: ElementViewProps<typeof inputGroupButton>) {
  const isSquare = !props.text && !(props.startIcon && props.endIcon);
  return (
    <InputGroupButton
      {...attributes}
      variant={props.variant}
      size={isSquare ? iconSizes[props.size] : props.size}
    >
      <ButtonLabel {...props} label={props.text} />
    </InputGroupButton>
  );
}

const InputGroupView = viewOfGroup(InputGroup);
const InputGroupTextView = viewOfText(InputGroupText);

export {
  InputGroupAddonView,
  InputGroupButtonView,
  InputGroupIconView,
  InputGroupInputView,
  InputGroupTextareaView,
  InputGroupTextView,
  InputGroupView,
};
