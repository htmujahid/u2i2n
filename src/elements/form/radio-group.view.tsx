import { createContext, useContext, type ComponentProps } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { partsOf } from "../parts.ts";
import type { radioGroup, radioGroupItem } from "./radio-group.ts";
import { useControl, useControlGroup } from "./use-control.ts";

const InGroupContext = createContext(false);

function RadioGroupView({ attributes, children }: ElementViewProps<typeof radioGroup>) {
  const { node } = useViewState();
  const control = useControlGroup("Options");
  const checked = partsOf(node, "radio-group-item").find(({ props }) => props.checked)?.id;
  return (
    <RadioGroup
      // Starts over when the inspector checks another one.
      key={checked}
      {...(attributes as ComponentProps<typeof RadioGroup>)}
      {...control}
      defaultValue={checked}
    >
      <InGroupContext value>{children}</InGroupContext>
    </RadioGroup>
  );
}

function RadioGroupItemView({ props, attributes }: ElementViewProps<typeof radioGroupItem>) {
  const { node } = useViewState();
  const control = useControl("Option");
  const isInGroup = useContext(InGroupContext);
  const item = (
    <RadioGroupItem
      {...(attributes as Partial<ComponentProps<typeof RadioGroupItem>>)}
      {...control}
      value={node.id}
    />
  );
  if (isInGroup) return item;
  // In a field that isn't in a group, it's one of its own.
  return (
    <RadioGroup
      aria-label="Options"
      className="w-auto"
      defaultValue={props.checked ? node.id : undefined}
    >
      {item}
    </RadioGroup>
  );
}

export { RadioGroupItemView, RadioGroupView };
