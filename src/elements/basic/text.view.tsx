import { Text } from "@/components/ui/text";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { text } from "./text.ts";

function TextView({ props, attributes }: ElementViewProps<typeof text>) {
  return (
    // Keeps the line breaks people type.
    <Text {...attributes} className="whitespace-pre-line">
      {props.text}
    </Text>
  );
}

export { TextView };
