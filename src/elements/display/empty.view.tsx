import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import type { emptyMedia } from "./empty.ts";

function EmptyMediaView({ props, attributes, children }: ElementViewProps<typeof emptyMedia>) {
  return (
    <EmptyMedia {...attributes} variant={props.icon ? "icon" : "default"}>
      <NamedIcon name={props.icon} />
      {children}
    </EmptyMedia>
  );
}

const EmptyView = viewOfGroup(Empty);
const EmptyHeaderView = viewOfGroup(EmptyHeader);
const EmptyTitleView = viewOfText(EmptyTitle);
const EmptyDescriptionView = viewOfText(EmptyDescription);
const EmptyContentView = viewOfText(EmptyContent);

export {
  EmptyContentView,
  EmptyDescriptionView,
  EmptyHeaderView,
  EmptyMediaView,
  EmptyTitleView,
  EmptyView,
};
