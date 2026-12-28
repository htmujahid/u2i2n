import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import type { breadcrumbLink } from "./breadcrumb.ts";
import { stay } from "./stay.ts";

function BreadcrumbLinkView({ props, attributes }: ElementViewProps<typeof breadcrumbLink>) {
  return (
    <BreadcrumbLink {...attributes} href="#" onClick={stay}>
      <PartText>{props.text}</PartText>
    </BreadcrumbLink>
  );
}

const BreadcrumbView = viewOfGroup(Breadcrumb);
const BreadcrumbListView = viewOfGroup(BreadcrumbList);
const BreadcrumbItemView = viewOfGroup(BreadcrumbItem);
const BreadcrumbPageView = viewOfText(BreadcrumbPage);
const BreadcrumbEllipsisView = viewOfShape(BreadcrumbEllipsis);
const BreadcrumbSeparatorView = viewOfShape(BreadcrumbSeparator);

export {
  BreadcrumbEllipsisView,
  BreadcrumbItemView,
  BreadcrumbLinkView,
  BreadcrumbListView,
  BreadcrumbPageView,
  BreadcrumbSeparatorView,
  BreadcrumbView,
};
