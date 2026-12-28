import type { ComponentProps, CSSProperties } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import type { toggleGroup, toggleGroupItem } from "./toggle-group.ts";
import { useControlGroup } from "./use-control.ts";

function ToggleGroupView({ props, attributes, children }: ElementViewProps<typeof toggleGroup>) {
  const { node } = useViewState();
  const control = useControlGroup("Options");
  const isMultiple = props.multiple === "several";
  const pressed = node.children.filter(({ props }) => props.pressed).map(({ id }) => id);
  const { style, ...others } = attributes as ComponentProps<typeof ToggleGroup>;
  return (
    <ToggleGroup
      // Starts over when the inspector presses another one.
      key={`${isMultiple} ${pressed.join(" ")}`}
      {...others}
      {...control}
      // Its own style has the gap in it, which this one takes the place of.
      style={{ ...(style as object), "--gap": 0 } as CSSProperties}
      variant={props.variant}
      size={props.size}
      orientation={props.orientation}
      spacing={0}
      multiple={isMultiple}
      defaultValue={isMultiple ? pressed : pressed.slice(0, 1)}
    >
      {children}
    </ToggleGroup>
  );
}

function ToggleGroupItemView({ props, attributes }: ElementViewProps<typeof toggleGroupItem>) {
  const { node } = useViewState();
  return (
    <ToggleGroupItem
      {...(attributes as Partial<ComponentProps<typeof ToggleGroupItem>>)}
      value={node.id}
    >
      <ButtonLabel {...props} label={props.text} />
    </ToggleGroupItem>
  );
}

export { ToggleGroupItemView, ToggleGroupView };
