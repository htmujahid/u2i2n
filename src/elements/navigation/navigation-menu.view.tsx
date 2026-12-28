import { createContext, useContext, type ComponentProps } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import { viewOfGroup, viewOfLabel } from "../part-view.tsx";
import { partsOf } from "../parts.ts";
import { PopupProvider, viewOfContent } from "../popup.tsx";
import type {
  navigationMenu,
  navigationMenuContent,
  navigationMenuItem,
  navigationMenuLink,
} from "./navigation-menu.ts";
import { stay } from "./stay.ts";

const InContentContext = createContext(false);

function NavigationMenuView({ attributes, children }: ElementViewProps<typeof navigationMenu>) {
  const { mode, node } = useViewState();
  const open = partsOf(node, "navigation-menu-item").find(({ props }) => props.open)?.id ?? null;
  return (
    <NavigationMenu
      {...(attributes as ComponentProps<typeof NavigationMenu>)}
      defaultValue={mode === "preview" ? open : null}
      aria-label="Main"
      // As tall as its links, also in a column with room left.
      className="flex-none"
    >
      {children}
    </NavigationMenu>
  );
}

function NavigationMenuItemView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof navigationMenuItem>) {
  const { node } = useViewState();
  return (
    <NavigationMenuItem
      {...(attributes as Partial<ComponentProps<typeof NavigationMenuItem>>)}
      value={node.id}
    >
      <PopupProvider open={props.open} thumbnail="trigger">
        {children}
      </PopupProvider>
    </NavigationMenuItem>
  );
}

const ContentPopup = viewOfContent(NavigationMenuContent, {
  placement: "below",
  className: "relative p-1 shadow",
});

function NavigationMenuContentView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof navigationMenuContent>) {
  return (
    <ContentPopup props={props} attributes={attributes}>
      <InContentContext value>{children}</InContentContext>
    </ContentPopup>
  );
}

function NavigationMenuLinkView({
  props,
  attributes,
}: ElementViewProps<typeof navigationMenuLink>) {
  const isInContent = useContext(InContentContext);
  return (
    <NavigationMenuLink
      {...attributes}
      href="#"
      onClick={stay}
      className={isInContent ? undefined : navigationMenuTriggerStyle()}
    >
      <ButtonLabel {...props} label={props.text} />
    </NavigationMenuLink>
  );
}

const NavigationMenuListView = viewOfGroup(NavigationMenuList);
const NavigationMenuTriggerView = viewOfLabel(NavigationMenuTrigger);

export {
  NavigationMenuContentView,
  NavigationMenuItemView,
  NavigationMenuLinkView,
  NavigationMenuListView,
  NavigationMenuTriggerView,
  NavigationMenuView,
};
