import { Checkbox } from "@/components/ui/checkbox";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { checkbox } from "./checkbox.ts";
import { useControl } from "./use-control.ts";

function CheckboxView({ props, attributes }: ElementViewProps<typeof checkbox>) {
  return <Checkbox {...attributes} {...useControl("Checkbox")} defaultChecked={props.checked} />;
}

export { CheckboxView };
