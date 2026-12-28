import type { ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import type { icon } from "./icon.ts";

function IconView({ props, attributes }: ElementViewProps<typeof icon>) {
  return (
    <span {...attributes} className="block shrink-0">
      <NamedIcon name={props.icon} className="size-full" />
    </span>
  );
}

export { IconView };
