import { Toggle } from "@/components/ui/toggle";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import type { toggle } from "./toggle.ts";

function ToggleView({ props, attributes }: ElementViewProps<typeof toggle>) {
  return (
    <Toggle
      {...attributes}
      variant={props.variant}
      size={props.size}
      defaultPressed={props.pressed}
    >
      <ButtonLabel {...props} label={props.text} />
    </Toggle>
  );
}

export { ToggleView };
