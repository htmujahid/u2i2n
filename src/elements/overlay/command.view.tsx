import type { ComponentProps } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import { partsOf } from "../parts.ts";
import type { command, commandGroup, commandInput, commandItem } from "./command.ts";

function CommandView({ attributes, children }: ElementViewProps<typeof command>) {
  const { node } = useViewState();
  const items = partsOf(node, "command-item").map(({ id, props }) => [id, props.text]);
  return (
    // Starts over when the inspector changes the items.
    <Command key={JSON.stringify(items)} {...attributes} aria-label="Command">
      {children}
    </Command>
  );
}

function CommandInputView({ props, attributes }: ElementViewProps<typeof commandInput>) {
  return <CommandInput {...attributes} placeholder={props.placeholder} />;
}

function CommandGroupView({ props, attributes, children }: ElementViewProps<typeof commandGroup>) {
  return (
    <CommandGroup {...attributes} heading={props.heading}>
      {children}
    </CommandGroup>
  );
}

function CommandItemView({ props, attributes, children }: ElementViewProps<typeof commandItem>) {
  const { node } = useViewState();
  return (
    <CommandItem
      {...(attributes as Partial<ComponentProps<typeof CommandItem>>)}
      value={node.id}
      label={props.text}
    >
      <ButtonLabel {...props} label={props.text} />
      {children}
    </CommandItem>
  );
}

const CommandListView = viewOfGroup(CommandList);
const CommandEmptyView = viewOfText(CommandEmpty);
const CommandShortcutView = viewOfText(CommandShortcut);
const CommandSeparatorView = viewOfShape(CommandSeparator);

export {
  CommandEmptyView,
  CommandGroupView,
  CommandInputView,
  CommandItemView,
  CommandListView,
  CommandSeparatorView,
  CommandShortcutView,
  CommandView,
};
