import { Box } from "@/components/ui/box";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { body } from "./body.ts";

function BodyView({ attributes, children }: ElementViewProps<typeof body>) {
  return (
    <Box {...attributes} className="flex-1 bg-background text-foreground">
      {/* Fills the page behind the body's margin too, as a browser does. */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-inherit" />
      {children}
    </Box>
  );
}

export { BodyView };
