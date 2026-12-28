import { PlayIcon } from "lucide-react";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { video } from "./video.ts";

// Only the look of a player, as a mockup has nothing to play.
function VideoView({ props, attributes }: ElementViewProps<typeof video>) {
  return (
    <div
      {...attributes}
      role="img"
      aria-label="Video"
      className="relative grid w-full place-items-center overflow-hidden bg-muted object-cover"
    >
      {props.poster && (
        <img
          src={props.poster}
          alt=""
          className="absolute inset-0 size-full [object-fit:inherit] [object-position:inherit]"
        />
      )}
      <span className="relative grid size-12 place-items-center rounded-full bg-background/90 text-foreground shadow-sm">
        <PlayIcon aria-hidden className="size-5 translate-x-px fill-current" />
      </span>
      <span className="absolute inset-x-3 bottom-3 flex items-center gap-2 text-xs">
        <span className="h-1 flex-1 bg-foreground/15">
          <span className="block h-full w-1/3 bg-foreground/60" />
        </span>
        {props.length && <span className="tabular-nums">{props.length}</span>}
      </span>
    </div>
  );
}

export { VideoView };
