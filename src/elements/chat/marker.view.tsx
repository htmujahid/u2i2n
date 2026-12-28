import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfMedia, viewOfText } from "../part-view.tsx";
import type { marker } from "./marker.ts";

function MarkerView({ props, attributes, children }: ElementViewProps<typeof marker>) {
  return (
    <Marker {...attributes} variant={props.variant}>
      {children}
    </Marker>
  );
}

const MarkerIconView = viewOfMedia(MarkerIcon);
const MarkerContentView = viewOfText(MarkerContent);

export { MarkerContentView, MarkerIconView, MarkerView };
