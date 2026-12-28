import { createContext, useContext, type ComponentProps } from "react";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
} from "@/components/ui/menubar";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import { PartText } from "../part-text.tsx";
import { viewOfGroup, viewOfLabel } from "../part-view.tsx";
import { partsOf } from "../parts.ts";
import { PopupProvider, viewOfContent, viewOfPopup, viewOfTrigger } from "../popup.tsx";
import type {
  contextMenu,
  contextMenuTrigger,
  dropdownMenu,
  menubarMenu,
  menuCheckboxItem,
  menuContent,
  menuGroup,
  menuItem,
  menuLabel,
  menuRadioGroup,
  menuRadioItem,
  menuSeparator,
  menuShortcut,
  menuSub,
  menuSubContent,
  menuSubTrigger,
} from "./menu.ts";

// The three menus have the same parts, each with a look of its own.
const dropdownParts = {
  Content: DropdownMenuContent,
  Group: DropdownMenuGroup,
  Label: DropdownMenuLabel,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioGroup: DropdownMenuRadioGroup,
  RadioItem: DropdownMenuRadioItem,
  Separator: DropdownMenuSeparator,
  Shortcut: DropdownMenuShortcut,
  Sub: DropdownMenuSub,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuSubContent,
};

const contextParts: typeof dropdownParts = {
  Content: ContextMenuContent,
  Group: ContextMenuGroup,
  Label: ContextMenuLabel,
  Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Separator: ContextMenuSeparator,
  Shortcut: ContextMenuShortcut,
  Sub: ContextMenuSub,
  SubTrigger: ContextMenuSubTrigger,
  SubContent: ContextMenuSubContent,
};

const menubarParts: typeof dropdownParts = {
  Content: MenubarContent,
  Group: MenubarGroup,
  Label: MenubarLabel,
  Item: MenubarItem,
  CheckboxItem: MenubarCheckboxItem,
  RadioGroup: MenubarRadioGroup,
  RadioItem: MenubarRadioItem,
  Separator: MenubarSeparator,
  Shortcut: MenubarShortcut,
  Sub: MenubarSub,
  SubTrigger: MenubarSubTrigger,
  SubContent: MenubarSubContent,
};

const PartsContext = createContext(dropdownParts);

const DropdownMenuRoot = viewOfPopup(DropdownMenu);
const ContextMenuRoot = viewOfPopup(ContextMenu, "trigger");
const MenubarMenuRoot = viewOfPopup(MenubarMenu, "trigger");

function DropdownMenuView(props: ElementViewProps<typeof dropdownMenu>) {
  return (
    <PartsContext value={dropdownParts}>
      <DropdownMenuRoot {...props} />
    </PartsContext>
  );
}

function ContextMenuView(props: ElementViewProps<typeof contextMenu>) {
  return (
    <PartsContext value={contextParts}>
      <ContextMenuRoot {...props} />
    </PartsContext>
  );
}

function MenubarMenuView(props: ElementViewProps<typeof menubarMenu>) {
  return (
    <PartsContext value={menubarParts}>
      <MenubarMenuRoot {...props} />
    </PartsContext>
  );
}

function ContextMenuTriggerView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof contextMenuTrigger>) {
  return (
    <ContextMenuTrigger render={<div {...attributes} />}>
      <PartText>{props.text}</PartText>
      {children}
    </ContextMenuTrigger>
  );
}

const DropdownMenuTriggerView = viewOfTrigger(DropdownMenuTrigger);
const MenubarView = viewOfGroup(Menubar);
const MenubarTriggerView = viewOfLabel(MenubarTrigger);

function RealContent(props: ComponentProps<typeof DropdownMenuContent>) {
  const { Content } = useContext(PartsContext);
  return <Content {...props} className="w-44" />;
}

const MenuContentPopup = viewOfContent(RealContent, {
  placement: "below",
  className: "w-44 shadow-md",
});

function MenuContentView(props: ElementViewProps<typeof menuContent>) {
  return <MenuContentPopup {...props} />;
}

function MenuGroupView({ attributes, children }: ElementViewProps<typeof menuGroup>) {
  const { Group } = useContext(PartsContext);
  return <Group {...attributes}>{children}</Group>;
}

function MenuLabelView({ props, attributes }: ElementViewProps<typeof menuLabel>) {
  const { Label } = useContext(PartsContext);
  return (
    <Label {...attributes}>
      <PartText>{props.text}</PartText>
    </Label>
  );
}

function MenuItemView({ props, attributes, children }: ElementViewProps<typeof menuItem>) {
  const { Item } = useContext(PartsContext);
  const { node } = useViewState();
  return (
    <Item
      {...(attributes as Partial<ComponentProps<typeof DropdownMenuItem>>)}
      value={node.id}
      variant={props.variant}
    >
      <ButtonLabel {...props} label={props.text} />
      {children}
    </Item>
  );
}

function MenuCheckboxItemView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof menuCheckboxItem>) {
  const { CheckboxItem } = useContext(PartsContext);
  return (
    <CheckboxItem {...attributes} defaultChecked={props.checked}>
      {props.text}
      {children}
    </CheckboxItem>
  );
}

function MenuRadioGroupView({ attributes, children }: ElementViewProps<typeof menuRadioGroup>) {
  const { RadioGroup } = useContext(PartsContext);
  const { node } = useViewState();
  const checked = partsOf(node, "menu-radio-item").find(({ props }) => props.checked)?.id;
  return (
    // Starts over when the inspector checks another one.
    <RadioGroup key={checked} {...attributes} defaultValue={checked}>
      {children}
    </RadioGroup>
  );
}

function MenuRadioItemView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof menuRadioItem>) {
  const { RadioItem } = useContext(PartsContext);
  const { node } = useViewState();
  return (
    <RadioItem
      {...(attributes as Partial<ComponentProps<typeof DropdownMenuRadioItem>>)}
      value={node.id}
    >
      {props.text}
      {children}
    </RadioItem>
  );
}

function MenuShortcutView({ props, attributes }: ElementViewProps<typeof menuShortcut>) {
  const { Shortcut } = useContext(PartsContext);
  return (
    <Shortcut {...attributes}>
      <PartText>{props.text}</PartText>
    </Shortcut>
  );
}

function MenuSeparatorView({ attributes }: ElementViewProps<typeof menuSeparator>) {
  const { Separator } = useContext(PartsContext);
  return <Separator {...attributes} />;
}

function MenuSubView({ props, attributes, children }: ElementViewProps<typeof menuSub>) {
  const { Sub } = useContext(PartsContext);
  return (
    <Sub>
      <div {...attributes}>
        <PopupProvider open={props.open}>{children}</PopupProvider>
      </div>
    </Sub>
  );
}

function MenuSubTriggerView({ props, attributes }: ElementViewProps<typeof menuSubTrigger>) {
  const { SubTrigger } = useContext(PartsContext);
  return (
    <SubTrigger {...attributes}>
      <ButtonLabel {...props} label={props.text} />
    </SubTrigger>
  );
}

function RealSubContent(props: ComponentProps<typeof DropdownMenuSubContent>) {
  const { SubContent } = useContext(PartsContext);
  return <SubContent {...props} />;
}

const MenuSubContentPopup = viewOfContent(RealSubContent, {
  placement: "beside",
  className: "w-36 shadow-lg",
});

function MenuSubContentView(props: ElementViewProps<typeof menuSubContent>) {
  return <MenuSubContentPopup {...props} />;
}

export {
  ContextMenuTriggerView,
  ContextMenuView,
  DropdownMenuTriggerView,
  DropdownMenuView,
  MenubarMenuView,
  MenubarTriggerView,
  MenubarView,
  MenuCheckboxItemView,
  MenuContentView,
  MenuGroupView,
  MenuItemView,
  MenuLabelView,
  MenuRadioGroupView,
  MenuRadioItemView,
  MenuSeparatorView,
  MenuShortcutView,
  MenuSubContentView,
  MenuSubTriggerView,
  MenuSubView,
};
