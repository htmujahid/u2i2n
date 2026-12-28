import { Skeleton } from "@/components/ui/skeleton";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { skeleton } from "./skeleton.ts";

function SkeletonView({ attributes }: ElementViewProps<typeof skeleton>) {
  return <Skeleton {...attributes} />;
}

export { SkeletonView };
