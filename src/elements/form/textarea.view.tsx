import { Textarea } from "@/components/ui/textarea";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { textarea } from "./textarea.ts";
import { useControl } from "./use-control.ts";

function TextareaView({ props, attributes }: ElementViewProps<typeof textarea>) {
  const control = useControl(props.placeholder || "Textarea");
  return <Textarea {...attributes} {...control} placeholder={props.placeholder} />;
}

export { TextareaView };
