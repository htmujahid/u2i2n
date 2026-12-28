import type { ComponentProps } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import { partsOf } from "../parts.ts";
import { PopupProvider, viewOfContent } from "../popup.tsx";
import type { select, selectItem, selectTrigger, selectValue } from "./select.ts";
import { useControl } from "./use-control.ts";

function SelectView({ props, attributes, children }: ElementViewProps<typeof select>) {
  const { mode, node } = useViewState();
  const parts = partsOf(node, "select-item");
  const items = parts.map(({ id, props }) => ({ value: id, label: props.text as string }));
  const selected = parts.find(({ props }) => props.selected)?.id;
  return (
    <Select
      // Starts over when the inspector changes the items.
      key={JSON.stringify([selected, items])}
      items={items}
      defaultValue={selected}
      defaultOpen={mode === "preview" && props.open}
    >
      <div {...attributes} className="flex">
        <PopupProvider open={props.open} thumbnail="trigger">
          {children}
        </PopupProvider>
      </div>
    </Select>
  );
}

function SelectTriggerView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof selectTrigger>) {
  const control = useControl("Select");
  return (
    <SelectTrigger {...attributes} {...control} size={props.size}>
      {children}
    </SelectTrigger>
  );
}

function SelectValueView({ props, attributes }: ElementViewProps<typeof selectValue>) {
  return <SelectValue {...attributes} placeholder={props.placeholder} />;
}

function SelectItemView({ props, attributes }: ElementViewProps<typeof selectItem>) {
  const { node } = useViewState();
  return (
    <SelectItem {...(attributes as Partial<ComponentProps<typeof SelectItem>>)} value={node.id}>
      {props.text}
    </SelectItem>
  );
}

const SelectContentView = viewOfContent(SelectContent, {
  placement: "below",
  fitsAnchor: true,
  className: "w-full min-w-36 shadow-md",
});
const SelectGroupView = viewOfGroup(SelectGroup);
const SelectLabelView = viewOfText(SelectLabel);
const SelectSeparatorView = viewOfShape(SelectSeparator);

export {
  SelectContentView,
  SelectGroupView,
  SelectItemView,
  SelectLabelView,
  SelectSeparatorView,
  SelectTriggerView,
  SelectValueView,
  SelectView,
};
