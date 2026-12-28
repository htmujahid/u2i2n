import { Switch } from "@/components/ui/switch";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { switchField } from "./switch.ts";
import { useControl } from "./use-control.ts";

function SwitchView({ props, attributes }: ElementViewProps<typeof switchField>) {
  return <Switch {...attributes} {...useControl("Switch")} defaultChecked={props.checked} />;
}

export { SwitchView };
