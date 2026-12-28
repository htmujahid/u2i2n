import { Input } from "@/components/ui/input";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { input } from "./input.ts";
import { useControl } from "./use-control.ts";

function InputView({ props, attributes }: ElementViewProps<typeof input>) {
  const control = useControl(props.placeholder || "Input");
  return <Input {...attributes} {...control} type={props.type} placeholder={props.placeholder} />;
}

export { InputView };
