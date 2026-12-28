import { Spinner } from "@/components/ui/spinner";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { spinner } from "./spinner.ts";

function SpinnerView({ attributes }: ElementViewProps<typeof spinner>) {
  return <Spinner {...attributes} />;
}

export { SpinnerView };
