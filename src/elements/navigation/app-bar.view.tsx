import type { ElementViewProps } from "@/editor/react/index.ts";
import type { appBar } from "./app-bar.ts";

// The bar at the top of a mobile screen.
function AppBarView({ attributes, children }: ElementViewProps<typeof appBar>) {
  return (
    <header {...attributes} className="w-full bg-background">
      {children}
    </header>
  );
}

export { AppBarView };
