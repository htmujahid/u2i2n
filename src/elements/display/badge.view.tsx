import { Badge } from "@/components/ui/badge";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import type { badge } from "./badge.ts";

function BadgeView({ props, attributes }: ElementViewProps<typeof badge>) {
  return (
    <Badge {...attributes} variant={props.variant}>
      <ButtonLabel {...props} label={props.text} />
    </Badge>
  );
}

export { BadgeView };
