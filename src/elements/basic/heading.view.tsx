import { Heading } from "@/components/ui/heading";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { heading } from "./heading.ts";

function HeadingView({ props, attributes }: ElementViewProps<typeof heading>) {
  return (
    <Heading {...attributes} level={props.level}>
      {props.text}
    </Heading>
  );
}

export { HeadingView };
