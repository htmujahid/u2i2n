import { Box } from "@/components/ui/box";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { row } from "./row.ts";

function RowView({ attributes, children }: ElementViewProps<typeof row>) {
  return <Box {...attributes}>{children}</Box>;
}

export { RowView };
