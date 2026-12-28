import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import type { card } from "./card.ts";

function CardView({ props, attributes, children }: ElementViewProps<typeof card>) {
  return (
    <Card {...attributes} size={props.size}>
      {children}
    </Card>
  );
}

const CardHeaderView = viewOfGroup(CardHeader);
const CardTitleView = viewOfText(CardTitle);
const CardDescriptionView = viewOfText(CardDescription);
const CardActionView = viewOfText(CardAction);
const CardContentView = viewOfText(CardContent);
const CardFooterView = viewOfText(CardFooter);

export {
  CardActionView,
  CardContentView,
  CardDescriptionView,
  CardFooterView,
  CardHeaderView,
  CardTitleView,
  CardView,
};
