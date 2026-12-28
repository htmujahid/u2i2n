import { Image } from "@/components/ui/image";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { image } from "./image.ts";

function ImageView({ props, attributes }: ElementViewProps<typeof image>) {
  return <Image {...attributes} src={props.src} alt={props.alt} />;
}

export { ImageView };
