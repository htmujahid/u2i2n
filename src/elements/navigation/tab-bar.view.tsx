import { cn } from "cn";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { PickedContext, useCurrent, usePicked } from "../parts.ts";
import type { tabBar, tabBarItem } from "./tab-bar.ts";

// The bar at the bottom of a mobile screen.
function TabBarView({ attributes, children }: ElementViewProps<typeof tabBar>) {
  return (
    <nav {...attributes} aria-label="Tab bar" className="flex h-14 w-full bg-background">
      <PickedContext value={usePicked()}>{children}</PickedContext>
    </nav>
  );
}

function TabBarItemView({ props, attributes }: ElementViewProps<typeof tabBarItem>) {
  const { isCurrent, pick } = useCurrent(props.current);
  return (
    <button
      {...attributes}
      type="button"
      aria-current={isCurrent ? "page" : undefined}
      onClick={pick}
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[10px] outline-none focus-visible:bg-muted",
        isCurrent ? "font-medium" : "text-muted-foreground",
      )}
    >
      <NamedIcon name={props.icon} className="size-5" />
      <span className="max-w-full truncate">{props.text}</span>
    </button>
  );
}

export { TabBarItemView, TabBarView };
