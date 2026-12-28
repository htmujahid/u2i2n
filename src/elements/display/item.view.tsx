import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import type { item, itemMedia } from "./item.ts";

function ItemView({ props, attributes, children }: ElementViewProps<typeof item>) {
  return (
    <Item {...attributes} variant={props.variant} size={props.size}>
      {children}
    </Item>
  );
}

function ItemMediaView({ props, attributes, children }: ElementViewProps<typeof itemMedia>) {
  return (
    <ItemMedia {...attributes} variant={props.icon ? "icon" : "default"}>
      <NamedIcon name={props.icon} />
      {children}
    </ItemMedia>
  );
}

const ItemHeaderView = viewOfText(ItemHeader);
const ItemContentView = viewOfText(ItemContent);
const ItemTitleView = viewOfText(ItemTitle);
const ItemDescriptionView = viewOfText(ItemDescription);
const ItemActionsView = viewOfText(ItemActions);
const ItemFooterView = viewOfText(ItemFooter);
const ItemGroupView = viewOfGroup(ItemGroup);
const ItemSeparatorView = viewOfShape(ItemSeparator);

export {
  ItemActionsView,
  ItemContentView,
  ItemDescriptionView,
  ItemFooterView,
  ItemGroupView,
  ItemHeaderView,
  ItemMediaView,
  ItemSeparatorView,
  ItemTitleView,
  ItemView,
};
