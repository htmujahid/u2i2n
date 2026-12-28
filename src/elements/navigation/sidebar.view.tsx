import { Button } from "@/components/ui/button";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import { NamedIcon } from "../icons.tsx";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import { PickedContext, useCurrent, usePicked } from "../parts.ts";
import type {
  sidebar,
  sidebarGroupAction,
  sidebarMenuAction,
  sidebarMenuButton,
  sidebarMenuSubButton,
} from "./sidebar.ts";
import { stay } from "./stay.ts";

// Without shadcn's Sidebar around its parts, as that one fixes itself to the window.
function SidebarView({ attributes, children }: ElementViewProps<typeof sidebar>) {
  return (
    <nav
      {...attributes}
      aria-label="Sidebar"
      className="flex flex-col bg-sidebar text-xs text-sidebar-foreground"
    >
      <PickedContext value={usePicked()}>{children}</PickedContext>
    </nav>
  );
}

function SidebarGroupActionView({
  props,
  attributes,
}: ElementViewProps<typeof sidebarGroupAction>) {
  return (
    <SidebarGroupAction {...attributes} type="button" aria-label={props.icon || "Action"}>
      <NamedIcon name={props.icon} />
    </SidebarGroupAction>
  );
}

// A button that looks like shadcn's, which only works inside its Sidebar.
function SidebarMenuButtonView({ props, attributes }: ElementViewProps<typeof sidebarMenuButton>) {
  const { isCurrent, pick } = useCurrent(props.current);
  return (
    <Button
      {...attributes}
      variant={isCurrent ? "secondary" : "ghost"}
      aria-current={isCurrent ? "page" : undefined}
      onClick={pick}
      className="peer/menu-button w-full justify-start gap-2 px-2 font-normal aria-[current]:font-medium"
    >
      <ButtonLabel {...props} label={props.text} />
    </Button>
  );
}

function SidebarMenuActionView({ props, attributes }: ElementViewProps<typeof sidebarMenuAction>) {
  return (
    <SidebarMenuAction {...attributes} type="button" aria-label={props.icon || "Action"}>
      <NamedIcon name={props.icon} />
    </SidebarMenuAction>
  );
}

function SidebarMenuSubButtonView({
  props,
  attributes,
}: ElementViewProps<typeof sidebarMenuSubButton>) {
  const { isCurrent, pick } = useCurrent(props.current);
  return (
    <SidebarMenuSubButton
      {...attributes}
      href="#"
      isActive={isCurrent}
      aria-current={isCurrent ? "page" : undefined}
      onClick={(event) => {
        stay(event);
        pick();
      }}
    >
      <ButtonLabel {...props} label={props.text} />
    </SidebarMenuSubButton>
  );
}

const SidebarHeaderView = viewOfText(SidebarHeader);
const SidebarContentView = viewOfGroup(SidebarContent);
const SidebarFooterView = viewOfText(SidebarFooter);
const SidebarSeparatorView = viewOfShape(SidebarSeparator);
const SidebarGroupView = viewOfGroup(SidebarGroup);
const SidebarGroupLabelView = viewOfText(SidebarGroupLabel);
const SidebarGroupContentView = viewOfGroup(SidebarGroupContent);
const SidebarMenuView = viewOfGroup(SidebarMenu);
const SidebarMenuItemView = viewOfGroup(SidebarMenuItem);
const SidebarMenuBadgeView = viewOfText(SidebarMenuBadge);
const SidebarMenuSubView = viewOfGroup(SidebarMenuSub);
const SidebarMenuSubItemView = viewOfGroup(SidebarMenuSubItem);

export {
  SidebarContentView,
  SidebarFooterView,
  SidebarGroupActionView,
  SidebarGroupContentView,
  SidebarGroupLabelView,
  SidebarGroupView,
  SidebarHeaderView,
  SidebarMenuActionView,
  SidebarMenuBadgeView,
  SidebarMenuButtonView,
  SidebarMenuItemView,
  SidebarMenuSubButtonView,
  SidebarMenuSubItemView,
  SidebarMenuSubView,
  SidebarMenuView,
  SidebarSeparatorView,
  SidebarView,
};
