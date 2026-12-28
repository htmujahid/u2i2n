import { MapPinIcon } from "lucide-react";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { map } from "./map.ts";

function MapView({ props, attributes }: ElementViewProps<typeof map>) {
  return (
    <div
      {...attributes}
      role="img"
      aria-label={`Map of ${props.place}`}
      className="relative grid w-full place-items-center overflow-hidden bg-muted"
    >
      <svg
        aria-hidden
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full fill-none stroke-background"
      >
        <path strokeWidth="10" d="M-10 130 L120 90 L330 120 M90 -10 L130 190 M230 -10 L210 190" />
        <path
          strokeWidth="4"
          d="M-10 40 L330 30 M20 -10 L40 190 M170 -10 L175 190 M280 -10 L290 190 M-10 165 L330 160 M-10 85 L100 70"
        />
      </svg>
      <span className="relative flex flex-col items-center gap-1 text-xs font-medium">
        <MapPinIcon aria-hidden className="size-7 fill-foreground stroke-background" />
        {props.place && (
          <span className="bg-background px-1.5 py-0.5 shadow-sm">{props.place}</span>
        )}
      </span>
    </div>
  );
}

export { MapView };
