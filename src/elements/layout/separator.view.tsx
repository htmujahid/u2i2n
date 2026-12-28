import { Separator } from "@/components/ui/separator";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { separator } from "./separator.ts";

function SeparatorView({ props, attributes }: ElementViewProps<typeof separator>) {
  return <Separator {...attributes} orientation={props.orientation} />;
}

export { SeparatorView };
