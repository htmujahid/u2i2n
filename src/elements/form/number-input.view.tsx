import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { numberInput } from "./number-input.ts";
import { useControl } from "./use-control.ts";

function NumberInputView({ props, attributes }: ElementViewProps<typeof numberInput>) {
  const control = useControl("Number");
  return (
    <NumberInput key={props.value} defaultValue={Number(props.value) || 0} className="contents">
      <NumberInputGroup
        {...attributes}
        className="flex h-8 w-full items-center border border-input focus-within:border-ring focus-within:ring-1 focus-within:ring-ring/50 dark:bg-input/30"
      >
        <NumberInputDecrement
          aria-label="Decrease"
          render={<Button variant="ghost" size="icon-sm" />}
        >
          <MinusIcon aria-hidden />
        </NumberInputDecrement>
        <NumberInputControl
          {...control}
          className="w-full min-w-0 flex-1 bg-transparent text-center text-xs tabular-nums outline-none"
        />
        <NumberInputIncrement
          aria-label="Increase"
          render={<Button variant="ghost" size="icon-sm" />}
        >
          <PlusIcon aria-hidden />
        </NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  );
}

export { NumberInputView };
