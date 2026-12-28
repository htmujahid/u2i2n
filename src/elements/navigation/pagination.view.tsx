import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfShape } from "../part-view.tsx";
import { PickedContext, useCurrent, usePicked } from "../parts.ts";
import type {
  pagination,
  paginationLink,
  paginationNext,
  paginationPrevious,
} from "./pagination.ts";
import { stay } from "./stay.ts";

function PaginationView({ attributes, children }: ElementViewProps<typeof pagination>) {
  return (
    <Pagination {...attributes}>
      <PickedContext value={usePicked()}>{children}</PickedContext>
    </Pagination>
  );
}

function PaginationLinkView({ props, attributes }: ElementViewProps<typeof paginationLink>) {
  const { isCurrent, pick } = useCurrent(props.current);
  return (
    <PaginationLink
      {...attributes}
      href="#"
      isActive={isCurrent}
      onClick={(event) => {
        stay(event);
        pick();
      }}
    >
      {props.text}
    </PaginationLink>
  );
}

function PaginationPreviousView({
  props,
  attributes,
}: ElementViewProps<typeof paginationPrevious>) {
  return <PaginationPrevious {...attributes} href="#" onClick={stay} text={props.text} />;
}

function PaginationNextView({ props, attributes }: ElementViewProps<typeof paginationNext>) {
  return <PaginationNext {...attributes} href="#" onClick={stay} text={props.text} />;
}

const PaginationContentView = viewOfGroup(PaginationContent);
const PaginationItemView = viewOfGroup(PaginationItem);
const PaginationEllipsisView = viewOfShape(PaginationEllipsis);

export {
  PaginationContentView,
  PaginationEllipsisView,
  PaginationItemView,
  PaginationLinkView,
  PaginationNextView,
  PaginationPreviousView,
  PaginationView,
};
