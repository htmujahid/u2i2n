import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/react/primitive";
import { cn } from "cn";
import type { ComponentProps } from "react";

const boxPrimitive = definePrimitive({
  name: "box",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
  agent: { actions: [] },
});

const { Root } = createParts(boxPrimitive, { root: "div" });

type BoxProps = Omit<ComponentProps<typeof Root>, "className"> & { className?: string };

function Box({ className, ...props }: BoxProps) {
  return <Root {...props} className={cn("flex flex-col", className)} />;
}

export { Box };
