import { Box } from "@/components/ui/box";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { box } from "./box.ts";

function BoxView({ attributes, children }: ElementViewProps<typeof box>) {
  return <Box {...attributes}>{children}</Box>;
}

export { BoxView };
