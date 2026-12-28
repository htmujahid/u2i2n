import { Box } from "@/components/ui/box";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { grid } from "./grid.ts";

function GridView({ attributes, children }: ElementViewProps<typeof grid>) {
  return <Box {...attributes}>{children}</Box>;
}

export { GridView };
