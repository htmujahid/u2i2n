import type { ComponentProps } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import { partsOf } from "../parts.ts";
import { PopupProvider, viewOfContent } from "../popup.tsx";
import type { combobox, comboboxInput, comboboxItem } from "./combobox.ts";
import { useControl } from "./use-control.ts";

function ComboboxView({ props, attributes, children }: ElementViewProps<typeof combobox>) {
  const { mode, node } = useViewState();
  const parts = partsOf(node, "combobox-item");
  const selected = parts.find(({ props }) => props.selected)?.id;
  return (
    <Combobox
      // Starts over when the inspector changes the items.
      key={JSON.stringify([selected, parts.map(({ id, props }) => [id, props.text])])}
      defaultValue={selected}
      defaultOpen={mode === "preview" && props.open}
    >
      <div {...attributes}>
        <PopupProvider open={props.open} thumbnail="trigger">
          {children}
        </PopupProvider>
      </div>
    </Combobox>
  );
}

function ComboboxInputView({ props, attributes }: ElementViewProps<typeof comboboxInput>) {
  const control = useControl(props.placeholder || "Combobox");
  return <ComboboxInput {...attributes} {...control} placeholder={props.placeholder} />;
}

function ComboboxItemView({ props, attributes }: ElementViewProps<typeof comboboxItem>) {
  const { node } = useViewState();
  return (
    <ComboboxItem
      {...(attributes as Partial<ComponentProps<typeof ComboboxItem>>)}
      value={node.id}
      label={props.text}
    >
      {props.text}
    </ComboboxItem>
  );
}

const ComboboxContentView = viewOfContent(ComboboxContent, {
  placement: "below",
  fitsAnchor: true,
  className: "w-full shadow-md",
});
const ComboboxEmptyView = viewOfText(ComboboxEmpty);
const ComboboxListView = viewOfGroup(ComboboxList);
const ComboboxGroupView = viewOfGroup(ComboboxGroup);
const ComboboxLabelView = viewOfText(ComboboxLabel);
const ComboboxSeparatorView = viewOfShape(ComboboxSeparator);

export {
  ComboboxContentView,
  ComboboxEmptyView,
  ComboboxGroupView,
  ComboboxInputView,
  ComboboxItemView,
  ComboboxLabelView,
  ComboboxListView,
  ComboboxSeparatorView,
  ComboboxView,
};
