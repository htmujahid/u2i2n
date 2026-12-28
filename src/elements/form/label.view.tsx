import { Label } from "@/components/ui/label";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { label } from "./label.ts";
import { useFieldLabel } from "./use-control.ts";

function LabelView({ props, attributes }: ElementViewProps<typeof label>) {
  return (
    <Label {...attributes} {...useFieldLabel()}>
      {props.text}
    </Label>
  );
}

export { LabelView };
